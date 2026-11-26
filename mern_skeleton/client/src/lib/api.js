const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

const request = async (path, options = {}) => {
  const { headers, token, ...requestOptions } = options;
  let response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...requestOptions,
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(requestOptions.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }
    throw new Error("Unable to reach the portfolio server. Please try again.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The portfolio server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(data?.error || `The request failed (${response.status}).`);
  }

  return data;
};

export const getProjects = (signal) =>
  request("/api/projects", { signal });

export const getQualifications = (signal) =>
  request("/api/qualifications", { signal });

export const getServices = (signal) =>
  request("/api/services", { signal });

export const submitContact = (contact) =>
  request("/api/contacts", {
    method: "POST",
    body: JSON.stringify(contact),
  });

export const registerUser = (user) =>
  request("/api/users", {
    method: "POST",
    body: JSON.stringify(user),
  });

export const signIn = (credentials) =>
  request("/auth/signin", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const signOut = () =>
  request("/auth/signout", { method: "GET" });

export const getContacts = (token, signal) =>
  request("/api/contacts", { token, signal });

export const createProject = (project, token) =>
  request("/api/projects", {
    method: "POST",
    token,
    body: JSON.stringify(project),
  });

export const updateProject = (id, project, token) =>
  request(`/api/projects/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(project),
  });

export const deleteProject = (id, token) =>
  request(`/api/projects/${id}`, { method: "DELETE", token });

export const createQualification = (qualification, token) =>
  request("/api/qualifications", {
    method: "POST",
    token,
    body: JSON.stringify(qualification),
  });

export const updateQualification = (id, qualification, token) =>
  request(`/api/qualifications/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(qualification),
  });

export const deleteQualification = (id, token) =>
  request(`/api/qualifications/${id}`, { method: "DELETE", token });

export const createService = (service, token) =>
  request("/api/services", {
    method: "POST",
    token,
    body: JSON.stringify(service),
  });

export const updateService = (id, service, token) =>
  request(`/api/services/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(service),
  });

export const deleteService = (id, token) =>
  request(`/api/services/${id}`, { method: "DELETE", token });

export const createContact = (contact, token) =>
  request("/api/contacts", {
    method: "POST",
    token,
    body: JSON.stringify(contact),
  });

export const updateContact = (id, contact, token) =>
  request(`/api/contacts/${id}`, {
    method: "PUT",
    token,
    body: JSON.stringify(contact),
  });

export const deleteContact = (id, token) =>
  request(`/api/contacts/${id}`, { method: "DELETE", token });
