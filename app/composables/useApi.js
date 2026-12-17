export function useApi() {
  const { $serviceApi } = useNuxtApp()

  return {
    registerAPI: {
      create: (body) => $serviceApi('/register/v1/create', { method: 'POST', body }),
    },
  }
}
