export const redirectToDashboard = (base_url: string, token: string) => {
  const url = new URL(base_url);
  url.searchParams.set("token", token);
  window.location.href = url.toString();
};
