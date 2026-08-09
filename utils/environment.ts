type TestUser = {
  username: string;
  password: string;
};

function requireEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. Copy .env.example to .env and provide a value.`,
    );
  }

  return value;
}

export function getMainUser(): TestUser {
  return {
    username: requireEnvironmentVariable('MAIN_USER'),
    password: requireEnvironmentVariable('MAIN_PASSWORD'),
  };
}

export function getLockedUser(): TestUser {
  return {
    username: requireEnvironmentVariable('LOCKED_USER'),
    password: requireEnvironmentVariable('LOCKED_PASSWORD'),
  };
}
