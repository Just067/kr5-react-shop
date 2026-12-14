import { MenuItem, TextField } from '@mui/material';

function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input',
  options = null
}) {
  const fieldId = `order-${name}`;

  if (as === 'select' && options) {
    return (
      <TextField
        id={fieldId}
        select
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        error={Boolean(error)}
        helperText={error || ' '}
        fullWidth
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    );
  }

  return (
    <TextField
      id={fieldId}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={Boolean(error)}
      helperText={error || ' '}
      fullWidth
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
    />
  );
}

export default FormField;