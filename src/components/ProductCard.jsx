import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Snackbar
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} руб.`;
  const [open, setOpen] = useState(false);

  function handleAdd() {
    onAddToCart(product);
    setOpen(true);
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          sx={{
            height: 180,
            objectFit: 'contain',
            p: 1
          }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {product.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        <Typography variant="h6" component="p" sx={{ mb: 1 }}>
          {formattedPrice}
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={product.category} size="small" variant="outlined" />

          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />

          <Chip
            label={`Рейтинг ${product.rating}`}
            color="secondary"
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
          >
            Подробнее
          </Button>

          <Button
            size="small"
            variant="contained"
            disabled={!product.isAvailable}
            onClick={handleAdd}
          >
            {product.isAvailable ? 'Добавить' : 'Недоступно'}
          </Button>

          <Snackbar
            open={open}
            autoHideDuration={1500}
            onClose={() => setOpen(false)}
            message={`«${product.title}» добавлен в корзину`}
          />
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
