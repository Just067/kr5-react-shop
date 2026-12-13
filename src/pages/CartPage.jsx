import { Link } from 'react-router-dom';
import { Button, Paper, Typography } from '@mui/material';

function CartPage() {
  return (
    <main className="app-main">
      <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
        <section className="cart-page">
          <Typography variant="h4" component="h2">
            Корзина товаров
          </Typography>

          <Typography color="text.secondary">
            На данном этапе корзина является заготовкой. Полноценная логика корзины может быть реализована как самостоятельная доработка КР №5.
          </Typography>

          <Button component={Link} to="/" variant="contained">
            Вернуться на главную
          </Button>
        </section>
      </Paper>
    </main>
  );
}

export default CartPage;
