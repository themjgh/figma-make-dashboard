import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { followersService } from '../services/followers.service';
import { GetFollowersRequest } from '../types/followers';
import { useLanguage } from '../contexts/LanguageContext';

export function useFollowers(params?: GetFollowersRequest) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['followers', params, language],
    queryFn: () => followersService.getFollowers(params),
  });
}

export function useFollowerDetails(followerId: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['follower', followerId, language],
    queryFn: () => followersService.getFollowerDetails(followerId),
    enabled: !!followerId,
  });
}

export function useRemoveFollower() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (followerId: string) => followersService.removeFollower(followerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followers'] });
    },
  });
}
