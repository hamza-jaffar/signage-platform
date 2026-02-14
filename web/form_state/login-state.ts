export type LoginState = {
  error?: string;
  fieldErrors?: {
    email?: string;
    password?: string;
  };
  response?: any;
  data?: {
    email?: string;
    password?: string;
  };
};

export const initialLoginState: LoginState = {
  error: "",
  fieldErrors: {
    email: "",
    password: "",
  },
  response: [],
  data: {
    email: "",
    password: "",
  },
};
