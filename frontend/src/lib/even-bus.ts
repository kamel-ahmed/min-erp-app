import mitt from "mitt";

type Events = {
  [k in "toggle-no-auth" | "toggle-msgprint"]: any;
};

export const emitter = mitt<Events>();
