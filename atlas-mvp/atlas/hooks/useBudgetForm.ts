"use client";

import { useCallback, useMemo, useReducer } from "react";
import { Budget, Client, ExtraInfo, Provider, ServiceItem, TemplateId } from "@/lib/types";
import { subtotal, total } from "@/lib/calculations";
import { buildExampleBudget } from "@/lib/example-budget";

function emptyBudget(): Budget {
  return {
    templateId: "classic",
    provider: { name: "", phone: "", email: "", address: "", logo: null },
    client: { name: "", phone: "" },
    meta: { number: "0001", date: new Date().toISOString().slice(0, 10), validUntil: "" },
    items: [],
    extra: { deadline: "", paymentMethod: "", notes: "" },
  };
}

type Action =
  | { type: "SET_PROVIDER"; payload: Partial<Provider> }
  | { type: "SET_CLIENT"; payload: Partial<Client> }
  | { type: "SET_META"; payload: Partial<Budget["meta"]> }
  | { type: "SET_EXTRA"; payload: Partial<ExtraInfo> }
  | { type: "SET_TEMPLATE"; payload: TemplateId }
  | { type: "ADD_ITEM" }
  | { type: "UPDATE_ITEM"; payload: { id: string; changes: Partial<ServiceItem> } }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "LOAD_EXAMPLE" }
  | { type: "RESET" };

function reducer(state: Budget, action: Action): Budget {
  switch (action.type) {
    case "SET_PROVIDER":
      return { ...state, provider: { ...state.provider, ...action.payload } };
    case "SET_CLIENT":
      return { ...state, client: { ...state.client, ...action.payload } };
    case "SET_META":
      return { ...state, meta: { ...state.meta, ...action.payload } };
    case "SET_EXTRA":
      return { ...state, extra: { ...state.extra, ...action.payload } };
    case "SET_TEMPLATE":
      return { ...state, templateId: action.payload };
    case "ADD_ITEM":
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: crypto.randomUUID(),
            name: "",
            description: "",
            quantity: 1,
            unitPrice: 0,
          },
        ],
      };
    case "UPDATE_ITEM":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload.changes } : item
        ),
      };
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((item) => item.id !== action.payload.id) };
    case "LOAD_EXAMPLE":
      return buildExampleBudget();
    case "RESET":
      return emptyBudget();
    default:
      return state;
  }
}

export function useBudgetForm() {
  const [budget, dispatch] = useReducer(reducer, undefined, emptyBudget);

  const setProvider = useCallback((payload: Partial<Provider>) => dispatch({ type: "SET_PROVIDER", payload }), []);
  const setClient = useCallback((payload: Partial<Client>) => dispatch({ type: "SET_CLIENT", payload }), []);
  const setMeta = useCallback((payload: Partial<Budget["meta"]>) => dispatch({ type: "SET_META", payload }), []);
  const setExtra = useCallback((payload: Partial<ExtraInfo>) => dispatch({ type: "SET_EXTRA", payload }), []);
  const setTemplate = useCallback((id: TemplateId) => dispatch({ type: "SET_TEMPLATE", payload: id }), []);
  const addItem = useCallback(() => dispatch({ type: "ADD_ITEM" }), []);
  const updateItem = useCallback(
    (id: string, changes: Partial<ServiceItem>) => dispatch({ type: "UPDATE_ITEM", payload: { id, changes } }),
    []
  );
  const removeItem = useCallback((id: string) => dispatch({ type: "REMOVE_ITEM", payload: { id } }), []);
  const loadExample = useCallback(() => dispatch({ type: "LOAD_EXAMPLE" }), []);
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  const totals = useMemo(
    () => ({ subtotal: subtotal(budget.items), total: total(budget.items) }),
    [budget.items]
  );

  return {
    budget,
    totals,
    setProvider,
    setClient,
    setMeta,
    setExtra,
    setTemplate,
    addItem,
    updateItem,
    removeItem,
    loadExample,
    reset,
  };
}
