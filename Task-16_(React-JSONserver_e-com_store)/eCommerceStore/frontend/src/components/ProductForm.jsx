import { useEffect, useState } from 'react'

import { Button, TextField, MenuItem, Stack } from '@mui/material'

const emptyForm = {
  name: '',
  category: '',
  price: '',
  stock: '',
  rating: '',
  image: ''
}

const categories = [
  'Electronics',
  'Footwear',
  'Accessories',
  'Home',
  'Fashion',
  'Sports',
  'Other'
]

function ProductForm({
  initialData,
  onSubmit,
  submitText = 'Save Product'
}) {

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  // Set existing product data during editing
  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData
      })
    }
  }, [initialData])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Form validation
  const validateForm = () => {
    const newErrors = {}
    if (!form.name.trim()) {
      newErrors.name = 'Product name is required'
    }

    if (!form.category) {
      newErrors.category = 'Select a category'
    }

    if (
      form.price === '' ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      newErrors.price = 'Enter a price greater than 0'
    }

    if (
      form.stock === '' ||
      !Number.isInteger(Number(form.stock)) ||
      Number(form.stock) < 0
    ) {
      newErrors.stock = 'Stock must be a whole number (0 or more)'
    }

    if (
      form.rating === '' ||
      !Number.isFinite(Number(form.rating)) ||
      Number(form.rating) < 0 ||
      Number(form.rating) > 5
    ) {
      newErrors.rating = 'Rating must be between 0 and 5'
    }

    if (
      form.image &&
      !/^https?:\/\//i.test(form.image)
    ) {
      newErrors.image = 'Enter a valid image URL'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit({
        ...form,
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        rating: Number(form.rating)
      })
    }
  }

  // Reset form
  const handleReset = () => {
    setForm(
      initialData
        ? { ...emptyForm, ...initialData }
        : emptyForm
    )
    setErrors({})
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="panel"
    >
      <div className="row g-3">
        {/* Product Name */}
        <div className="col-md-6">
          <TextField
            fullWidth
            label="Product Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            required
          />
        </div>
        {/* Category */}
        <div className="col-md-6">
          <TextField
            select
            fullWidth
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            error={!!errors.category}
            helperText={errors.category}
            required
          >
            <MenuItem value="">
              Select Category
            </MenuItem>
            {categories.map(category => (
              <MenuItem
                key={category}
                value={category}
              >
                {category}
              </MenuItem>
            ))}
          </TextField>
        </div>
        {/* Price */}
        <div className="col-md-4">
          <TextField
            fullWidth
            type="number"
            label="Price (₹)"
            name="price"
            value={form.price}
            onChange={handleChange}
            error={!!errors.price}
            helperText={errors.price}
            inputProps={{
              min: 0,
              step: '0.01'
            }}
            required
          />
        </div>
        {/* Stock */}
        <div className="col-md-4">
          <TextField
            fullWidth
            type="number"
            label="Stock"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            error={!!errors.stock}
            helperText={errors.stock}
            inputProps={{
              min: 0,
              step: 1
            }}
            required
          />
        </div>
        {/* Rating */}
        <div className="col-md-4">
          <TextField
            fullWidth
            type="number"
            label="Rating (0–5)"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            error={!!errors.rating}
            helperText={errors.rating}
            inputProps={{
              min: 0,
              max: 5,
              step: 0.1
            }}
            required
          />
        </div>
        {/* Image URL */}
        <div className="col-12">
          <TextField
            fullWidth
            label="Image URL"
            name="image"
            value={form.image}
            onChange={handleChange}
            error={!!errors.image}
            helperText={
              errors.image || 'Optional: paste an image URL'
            }
          />
        </div>
      </div>
      <Stack
        direction="row"
        spacing={2}
        className="mt-4"
      >
        <Button
          type="submit"
          variant="contained"
        >
          {submitText}
        </Button>
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          onClick={handleReset}
        >
          Reset
        </Button>
      </Stack>
    </form>
  )
}

export default ProductForm