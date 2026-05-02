import { useEffect, useContext, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Loader2, CheckCircle, XCircle, Users, ArrowRight } from 'lucide-react';

const InvitePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useContext(AuthContext);
  
  const [status, setStatus] = useState('validating'); // validating, ready, success, error
  const [error, setError] = useState('');
  const [groupData, setGroupData] = useState(null);
  const [joining, setJoining] = useState(false);

  const token = searchParams.get('token');
  const groupId = searchParams.get('groupId');

  useEffect(() => {
    const validateToken = async () => {
      if (!token || !groupId) {
        setStatus('error');
        setError('Missing invite token or group ID.');
        return;
      }

      try {
        const { data } = await axios.get(`/api/invite/validate?token=${token}`);
        setGroupData(data);
        setStatus('ready');
      } catch (err) {
        setStatus('error');
        setError(err.response?.data?.message || 'Invalid or expired invite link.');
      }
    };

    validateToken();
  }, [token, groupId]);

  const handleJoin = async () => {
    if (!user) {
      // Redirect to register with token/groupId
      navigate(`/register?inviteToken=${token}&groupId=${groupId}`);
      return;
    }

    setJoining(true);
    try {
      const { data } = await axios.post('/api/invite/join', { token, groupId });
      setStatus('success');
      setTimeout(() => {
        navigate(`/groups/${data.groupId}`);
      }, 2000);
    } catch (err) {
      setStatus('error');
      setError(err.response?.data?.message || 'Failed to join group.');
    } finally {
      setJoining(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfdff] p-6">
      <div className="w-full max-w-md bg-white rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] p-10 text-center slide-up">
        {status === 'validating' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-app-primary animate-spin" />
            </div>
            <h2 className="text-[20px] font-bold text-app-text mb-2">Validating Invite</h2>
            <p className="text-[14px] text-gray-400 font-medium">Please wait while we verify your invitation...</p>
          </>
        )}

        {status === 'ready' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-6 text-app-primary">
              <Users className="w-8 h-8" />
            </div>
            <h2 className="text-[22px] font-bold text-app-text mb-2">You're Invited!</h2>
            <p className="text-[14px] text-gray-400 mb-8 font-medium">
              You have been invited to join the group <span className="text-app-text font-bold">"{groupData.groupName}"</span>
            </p>
            
            <button 
              onClick={handleJoin}
              disabled={joining}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-app-primary to-app-secondary text-white font-bold text-[15px] shadow-lg shadow-app-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              {joining ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Joining...
                </>
              ) : (
                <>
                  Join Group <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            
            {!user && (
              <p className="mt-6 text-[12px] text-gray-400 font-medium">
                You will be asked to create an account first.
              </p>
            )}
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-[20px] font-bold text-app-text mb-2">Welcome Aboard!</h2>
            <p className="text-[14px] text-gray-400 font-medium">You are now a member of "{groupData?.groupName}". Redirecting...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-6 text-red-500">
              <XCircle className="w-8 h-8" />
            </div>
            <h2 className="text-[20px] font-bold text-app-text mb-2">Invite Error</h2>
            <p className="text-[14px] text-red-400 mb-8 font-medium">{error}</p>
            <button 
              onClick={() => navigate('/')}
              className="w-full py-3.5 rounded-xl bg-app-text text-white font-bold text-[14px] hover:opacity-90 transition-all"
            >
              Back to Home
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default InvitePage;
