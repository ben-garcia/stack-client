import {
  ChangeEvent,
  FocusEvent,
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { StringSchema } from 'yup';

type Fields<T extends object> = Partial<Record<keyof T, boolean>>;
type FieldErrors<T extends object> = Partial<Record<keyof T, string[]>> & {
  response?: string[];
};

/**
 * Create the initial object that tracks both when a field has
 * received initial focus.
 *
 * @param values the form values being validated.
 *
 * @return object with the properties of T and value of false.
 */
const createInitialFields = <T extends object>(values: T): Fields<T> =>
  (Object.keys(values) as Array<keyof T>).reduce<Fields<T>>((acc, field) => {
    acc[field] = false;
    return acc;
  }, {});

/**
 * Create the initial object that field erorrs.
 *
 * @param values the form values being validated.
 *
 * @return object with the properties of T and with value of empty array.
 */
const createInitialErrors = <T extends Record<string, string>>(
  values: T
): FieldErrors<T> => {
  const initial = {} as Record<keyof T, string[]>;
  (Object.keys(values) as Array<keyof T>).forEach(field => {
    initial[field] = [];
  });
  return initial as FieldErrors<T>;
};

/**
 * Extract the error send from the server.
 *
 * @param err the exios error object.
 *
 * @return array of error messages.
 */
const extractApiErrors = (err: unknown): string[] => {
  const axiosError = err as { response?: { data?: { error?: unknown } } };
  const apiError = axiosError?.response?.data?.error;

  if (Array.isArray(apiError)) {
    return apiError.map(String);
  }
  if (typeof apiError === 'string' && apiError.length > 0) {
    return [apiError];
  }
  if (err instanceof Error && err.message) {
    return [err.message];
  }
  return ['API request failed. Please try again.'];
};

/**
 * Validate form field inputs and handle form submission.
 *
 * @param initialFieldValues Initial state values for each form field.
 * @param schema Yup string schemas keyed by field name.
 * @param onSubmit Callback invoked after all fields pass validation.
 */
const useForm = <T extends Record<string, string>>(
  initialFieldValues: T,
  schema: { [P in keyof T]: StringSchema<string> },
  onSubmit: (values: T) => void | Promise<string[] | void>
) => {
  const [values, setValues] = useState<T>(initialFieldValues);
  const [errors, setErrors] = useState<FieldErrors<T>>(() =>
    createInitialErrors(initialFieldValues)
  );
  // Track when fields receive focus, used for validation in onChange -- after
  // initial focus.
  const [focusedFields, setFocusedFields] = useState<Fields<T>>(() =>
    createInitialFields(initialFieldValues)
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Track fields that have been received focus once. Trigger validaton during
  // onChange event.
  const initialFocusSeenRef = useRef<Fields<T>>(
    createInitialFields(initialFieldValues)
  );
  // Track when component is unmounted.
  // FIXES: Warning: Can't perform a React state update on an unmounted component.
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const isFieldName = (name: string): name is Extract<keyof T, string> =>
    Object.prototype.hasOwnProperty.call(initialFieldValues, name);

  const setFieldErrors = (
    field: Extract<keyof T, string>,
    fieldErrors: string[]
  ) => {
    setErrors(prev => ({
      ...prev,
      [field]: fieldErrors,
    }));
  };

  const validateField = async (
    field: Extract<keyof T, string>,
    value: string
  ): Promise<string[]> => {
    try {
      await schema[field].validate(value, { abortEarly: false });

      if (isMountedRef.current) setFieldErrors(field, []);
      return [];
    } catch (error) {
      const yupError = error as { errors?: unknown };
      const fieldErrors: string[] = Array.isArray(yupError?.errors)
        ? yupError.errors.map(String)
        : ['Invalid value'];

      if (isMountedRef.current) setFieldErrors(field, fieldErrors);
      return fieldErrors;
    }
  };

  const handleBlur = async (e: FocusEvent<HTMLInputElement>) => {
    const { name: field, value } = e.target;
    if (!isFieldName(field)) return;

    await validateField(field, value);
  };

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const { name: field, value } = e.target;
    if (!isFieldName(field)) return;

    setValues(prev => ({
      ...prev,
      [field]: value,
    }));

    if (focusedFields[field]) {
      await validateField(field, value);
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    const { name: field } = e.target;
    if (!isFieldName(field)) return;

    if (!initialFocusSeenRef.current[field]) {
      initialFocusSeenRef.current[field] = true;
      return;
    }

    setFocusedFields(prev => ({
      ...prev,
      [field]: true,
    }));
  };

  const isFormValid = useMemo(() => {
    return (Object.keys(schema) as Array<Extract<keyof T, string>>).every(key =>
      schema[key].isValidSync(values[key])
    );
  }, [schema, values]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    initialFocusSeenRef.current = createInitialFields(initialFieldValues);
    setFocusedFields(createInitialFields(initialFieldValues));
    setErrors(prev => ({
      ...prev,
      response: [],
    }));
    setIsSubmitting(true);

    const fieldKeys = Object.keys(values) as Array<Extract<keyof T, string>>;
    const validationResults = await Promise.all(
      fieldKeys.map(key => validateField(key, values[key]))
    );

    const hasValidationErrors = validationResults.some(
      fieldErrs => fieldErrs.length > 0
    );

    if (hasValidationErrors) {
      if (isMountedRef.current) setIsSubmitting(false);
      return;
    }

    try {
      await onSubmit(values);
    } catch (err) {
      if (isMountedRef.current) {
        setErrors(prev => ({
          ...prev,
          response: extractApiErrors(err),
        }));
      }
    } finally {
      if (isMountedRef.current) setIsSubmitting(false);
    }
  };

  return {
    errors,
    handleBlur,
    handleChange,
    handleFocus,
    handleSubmit,
    isFormValid,
    isSubmitting,
    values,
  };
};

export default useForm;
