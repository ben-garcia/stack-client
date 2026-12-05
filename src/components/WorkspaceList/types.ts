import { Workspace } from 'store';

export interface WorkspaceListProps {
  className?: string;
  workspaces: Workspace[]; // user's workspaces
}
