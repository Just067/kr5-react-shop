import { Link } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, removeItem, setQuantity, clearCart, totalPrice, totalQuantity } =
    useCart();

  if (items.length === 0) {
    return (
      <main className="app-main">
        <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">Корзина пуста</Typography>
          <Typography color="text.secondary">
            Добавьте товары из каталога, чтобы оформить заявку.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained" sx={{ justifySelf: 'start' }}>
            Перейти в каталог
          </Button>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="h4" component="h2">Корзина</Typography>
          <Button color="error" onClick={clearCart}>Очистить корзину</Button>
        </Box>

        <Stack spacing={2}>
          {items.map((item) => (
            <Card key={item.id}>
              <Box sx={{ display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: 2, p: 2 }}>
                {item.image && (
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.title}
                    sx={{ height: 120, objectFit: 'contain', bgcolor: 'grey.100' }}
                  />
                )}

                <CardContent sx={{ display: 'grid', gap: 1, p: 0 }}>
                  <Typography variant="h6" component="h3">{item.title}</Typography>
                  <Typography color="text.secondary">
                    {item.price.toLocaleString('ru-RU')} руб. × {item.quantity} ={' '}
                    <strong>{(item.price * item.quantity).toLocaleString('ru-RU')} руб.</strong>
                  </Typography>

                  <Stack direction="row" spacing={1} alignItems="center">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      aria-label="Уменьшить количество"
                    >
                      −
                    </Button>
                    <Typography>{item.quantity}</Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      aria-label="Увеличить количество"
                    >
                      +
                    </Button>
                  </Stack>
                </CardContent>

                <IconButton
                  aria-label={`Удалить ${item.title}`}
                  onClick={() => removeItem(item.id)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Card>
          ))}
        </Stack>

        <Paper elevation={2} sx={{ p: 3, display: 'grid', gap: 2 }}>
          <Alert severity="info">
            Корзина — самостоятельная доработка КР №5. Оформление заказа здесь не подключено к backend;
            для оформления перейдите на страницу заявки.
          </Alert>

          <Typography variant="h6">
            Итого: {totalQuantity} шт. на {totalPrice.toLocaleString('ru-RU')} руб.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/order" variant="contained">
              Оформить заявку
            </Button>
            <Button component={Link} to="/catalog" variant="outlined">
              Продолжить покупки
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </main>
  );
}

export default CartPage;