import { useCallback, useReducer } from "react";

type State = { tag?: string };
type Action = { type: "setTag"; tag?: string };

function reducer(state: State, action: Action) {
  switch (action.type) {
    case "setTag": return { ...state, tag: action.tag };
    default: return state;
  }
}

export default function useReducerFilter(initial?: string) {
  const [state, dispatch] = useReducer(reducer, { tag: initial });
  const setTag = useCallback((tag?: string) => dispatch({ type: "setTag", tag }), []);
  return { tag: state.tag, setTag } as const;
}
