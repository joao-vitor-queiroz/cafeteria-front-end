'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/use-auth-store';
import type { AuthSession } from '@/types/auth';

export const AUTH_SESSION_QUERY_KEY = ['auth-session'] as const;

export function useSignup() {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.signup,
    onSuccess: (result) => {
      if (result.authenticated && result.user) {
        setUser(result.user);
        queryClient.setQueryData<AuthSession>(AUTH_SESSION_QUERY_KEY, {
          authenticated: true,
          user: result.user,
        });
      }
    },
  });
}

export function useLogin() {
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => {
      setUser(user);
      queryClient.setQueryData<AuthSession>(AUTH_SESSION_QUERY_KEY, {
        authenticated: true,
        user,
      });
    },
  });
}

export function useLogout() {
  const clearUser = useAuthStore((state) => state.clearUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      clearUser();
      queryClient.setQueryData<AuthSession>(AUTH_SESSION_QUERY_KEY, {
        authenticated: false,
        user: null,
      });
    },
  });
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: authService.requestPasswordReset,
  });
}
