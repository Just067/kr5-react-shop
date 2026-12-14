import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';
import { Alert, Box, Button, Chip, Paper, Stack, Typography, Checkbox, FormControlLabel, FormHelperText } from '@mui/material';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const TOPIC_OPTIONS = [
  { value: 'general', label: 'Общий вопрос' },
  { value: 'product', label: 'Вопрос по товару' },
  { value: 'order', label: 'Оформление заказа' },
  { value: 'other', label: 'Другое' }
];

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  consent: false
};

function OrderPage() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('productId');
  const productTitle = searchParams.get('productTitle');

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  // Загрузка черновика
  useEffect(() => {
    const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!savedDraft) return;
    try {
      const parsedDraft = JSON.parse(savedDraft);
      setFormData({ ...initialFormData, ...parsedDraft });
    } catch {
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    }
  }, []);

  // Если пришли со страницы товара — предзаполняем тему
  useEffect(() => {
    if (!productId) return;
    setFormData((prev) => ({ ...prev, topic: 'product' }));
  }, [productId]);

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      return;
    }

    // Товар — часть заявки, добавляем в отправляемые данные
    const payload = {
      ...formData,
      productId: productId ? Number(productId) : null,
      productTitle: productTitle || null
    };

    console.table(payload);

    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  return (
    <main className="app-main">
      <Paper component="section" elevation={2} sx={{ p: 3, display: 'grid', gap: 3 }}>
        <Box>
          <Typography variant="h5" component="h2" gutterBottom>
            Заявка на консультацию
          </Typography>
          <Typography color="text.secondary">
            Заполните форму. Данные сохраняются как черновик в браузере.
          </Typography>
        </Box>

        {/* Показываем, о каком товаре речь, если пришли с карточки */}
        {productTitle && (
          <Chip
            label={`Товар: ${productTitle}`}
            color="primary"
            variant="outlined"
            sx={{ justifySelf: 'start' }}
          />
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleFieldChange}
            placeholder="Введите имя"
          />

          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
          />

          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={isSubmitted ? errors.phone : ''}
            onChange={handleFieldChange}
            placeholder="+7 999 000-00-00"
          />

          {/* NEW: тема заявки */}
          <FormField
            label="Тема заявки"
            name="topic"
            as="select"
            options={TOPIC_OPTIONS}
            value={formData.topic}
            error={isSubmitted ? errors.topic : ''}
            onChange={handleFieldChange}
          />

          <FormField
            label="Комментарий"
            name="comment"
            value={formData.comment}
            error={isSubmitted ? errors.comment : ''}
            onChange={handleFieldChange}
            placeholder="Кратко опишите задачу"
            as="textarea"
          />

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  name="consent"
                  checked={formData.consent}
                  onChange={handleFieldChange}
                  color="primary"
                />
              }
              label="Согласен на обработку персональных данных"
            />

            {isSubmitted && errors.consent && (
              <FormHelperText error sx={{ ml: 0 }}>
                {errors.consent}
              </FormHelperText>
            )}
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" type="submit">Отправить заявку</Button>
            <Button
              variant="outlined"
              type="button"
              onClick={() => {
                setFormData(initialFormData);
                setFormMessage('');
                setIsSubmitted(false);
                localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
              }}
            >
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            <Alert severity={isFormValid ? 'success' : 'warning'}>{formMessage}</Alert>
          )}
        </Box>
      </Paper>
    </main>
  );
}

export default OrderPage;