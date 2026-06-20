import InquiriesManager from '../admin/InquiriesManager';
import useAuthStore from '../../store/authStore';
export default function AgentInquiries() {
  const { user } = useAuthStore();
  return <InquiriesManager agentId={user.agentId} />;
}
