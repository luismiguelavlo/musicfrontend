import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ROUTES, getRoutePath } from '../../routes/routeConfig';

export const useNavigation = () => {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();

  const goToHome = () => navigate(ROUTES.HOME);
  const goToPlaylist = (id: string) => navigate(getRoutePath('PLAYLIST', { id }));
  const goToSearch = () => navigate(ROUTES.SEARCH);
  const goToLibrary = () => navigate(ROUTES.LIBRARY);
  const goToProfile = () => navigate(ROUTES.PROFILE);
  const goBack = () => navigate(-1);
  const goForward = () => navigate(1);

  return {
    navigate,
    params,
    location,
    goToHome,
    goToPlaylist,
    goToSearch,
    goToLibrary,
    goToProfile,
    goBack,
    goForward
  };
};
