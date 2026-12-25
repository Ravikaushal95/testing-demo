
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useEffect } from 'react';
const rule = yup.object().shape({
  title: yup.string().required(),
  price: yup.string().required(),
  category: yup.string().required(),
  pic: yup.mixed()
})
const EditProduct = () => {

  const navigate = useNavigate()
  const { state } = useLocation()
  useEffect(() => {
    setValue('title', state.title)
    setValue('price', state.price)
    setValue('category', state.category)
  }, [state])
  const { register, handleSubmit, setValue, formState: { errors } }: any = useForm({ resolver: yupResolver(rule) })
  const handleUpdate = async (data: any) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('price', data.price)
    formData.append('category', data.category)
    formData.append('pic', data.pic[0])
    try {
      const token: any = JSON.parse(localStorage.getItem('token') as any)
      const res = await axios.put(`http://localhost:3000/edit-product/${state._id}`, formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      if (res.data?.success) {
        Swal.fire({
          title: "Product Update",
          text: res?.data?.message,
          icon: "success"
        })
        navigate('/view-product')
      }
      else {
        Swal.fire({
          title: "Product Update",
          text: res?.data?.message,
          icon: "error"
        })
      }
    } catch (err) {
      Swal.fire({
        title: "Product Update",
        text: "Internal server Error",
        icon: "error"
      })
    }
  }
  return (
    
<div className="update-page">
  <div className="row">
    <div className="col-sm-7 col-md-6 col-lg-5 mx-auto mt-4">

      <div className="update-card">

        {/* Heading */}
        <div className="form-heading">
          <div className="heading-icon">
            <i className="bi bi-box-seam"></i>
          </div>

          <h2>Update <span>Product</span></h2>
          <p>Update your product details below</p>
        </div>

        <form onSubmit={handleSubmit(handleUpdate)}>

          {/* Title */}
          <div className="form-group">
            <label>Product Title</label>
            <div className="input-group-custom">
              <i className="bi bi-tag"></i>
              <input
                {...register('title')}
                type="text"
                className="form-control"
                placeholder="Enter product name"
              />
            </div>
            {errors.title && <p className="form-error">{errors.title.message}</p>}
          </div>

          {/* Price */}
          <div className="form-group">
            <label>Product Price</label>
            <div className="input-group-custom">
              <i className="bi bi-currency-rupee"></i>
              <input
                {...register('price')}
                type="text"
                className="form-control"
                placeholder="Enter product price"
              />
            </div>
            {errors.price && <p className="form-error">{errors.price.message}</p>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Product Category</label>
            <div className="input-group-custom">
              <i className="bi bi-grid"></i>
              <input
                {...register('category')}
                type="text"
                className="form-control"
                placeholder="Enter product category"
              />
            </div>
            {errors.category && <p className="form-error">{errors.category.message}</p>}
          </div>

          {/* Image */}
          <div className="form-group">
            <label>Product Image</label>
            <div className="file-upload">
              <i className="bi bi-cloud-arrow-up"></i>
              <input
                {...register('pic')}
                type="file"
                className="form-control"
                accept="image/*"
              />
            </div>
            <small>Choose JPG, PNG or WEBP image</small>
            {errors.pic && <p className="form-error">{errors.pic.message}</p>}
          </div>

          {/* Submit */}
          <button type="submit" className="update-submit">
            <i className="bi bi-check2-circle me-2"></i>
            Update Product
            <i className="bi bi-arrow-right ms-2"></i>
          </button>

        </form>
      </div>

    </div>
  </div>
</div>

  )
}

export default EditProduct


