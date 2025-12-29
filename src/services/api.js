const API_URL = 'https://jsonplaceholder.typicode.com';

const owners = ['Ana', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Fernanda'];

export async function getProjects(limit = 12) {
  const response = await fetch(`${API_URL}/todos?_limit=${limit}`);
  if (!response.ok) {
    throw new Error('N\u00e3o foi poss\u00edvel carregar as solu\u00e7\u00f5es.');
  }
  const data = await response.json();
  return data.map((item, index) => ({
    ...item,
    owner: owners[index % owners.length],
  }));
}

export async function createProject(payload) {
  const response = await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: payload.title,
      completed: false,
      owner: payload.owner,
    }),
  });

  if (!response.ok) {
    throw new Error('N\u00e3o foi poss\u00edvel simular o cadastro.');
  }

  const data = await response.json();
  return {
    ...data,
    owner: payload.owner,
  };
}

export async function getReportData() {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) {
    throw new Error('N\u00e3o foi poss\u00edvel carregar o relat\u00f3rio.');
  }
  return response.json();
}
