import InspectionsManager from '../admin/InspectionsManager';
import useAuthStore from '../../store/authStore';
export default function AgentInspections() {
  const { user } = useAuthStore();
  return <InspectionsManager agentId={user.agentId} />;
}
