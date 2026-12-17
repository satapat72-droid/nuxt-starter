export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  async function serviceFetch(path, options = {}) {
    return await $fetch(path, {
      baseURL: config.public.serviceApiBase,
      ...options,
    })
  }

  return {
    provide: { serviceApi: serviceFetch },
  }
})
