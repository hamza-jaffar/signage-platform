export type SignupState = {
  error?: string | null;
  fieldErrors?: {
    name?: string;
    email?: string;
    password?: string;
    confirm_password?: string;
  };
  response?: any;
  data?: {
    name?: string;
    email?: string;
    password?: string;
    confirm_password?: string;
  };
  message?: string;
  token?: string;
};

export const initialSignupState: SignupState = {
  error: "",
  fieldErrors: {
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  },
  response: [],
  data: {
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  },
  message: "",
  token: "",
};
