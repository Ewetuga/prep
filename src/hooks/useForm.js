import { useState } from 'react';

// Minimal form state + validation. rules: { field: (value, allValues) => errorString }
export default function useForm(initial, rules = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const validateAll = (vals) => {
    const next = {};
    Object.keys(rules).forEach((k) => { const e = rules[k](vals[k], vals); if (e) next[k] = e; });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;

  setValues((p) => {
    let v;

    if (type === 'checkbox' && Array.isArray(p[name])) {
      v = checked
        ? [...p[name], value]
        : p[name].filter((item) => item !== value);
    } else {
      v = type === 'checkbox' ? checked : value;
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: rules[name]?.(v, { ...p, [name]: v }) || '',
      }));
    }

    return { ...p, [name]: v };
  });
};
  const handleBlur = (e) => {
    const { name } = e.target;
    if (rules[name]) setErrors((p) => ({ ...p, [name]: rules[name](values[name], values) }));
  };
  const handleSubmit = (onValid) => (e) => { e.preventDefault(); if (validateAll(values)) onValid(values); };
  return { values, errors, setValues, handleChange, handleBlur, handleSubmit, reset: () => { setValues(initial); setErrors({}); } };
}
