import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from 'react-hook-form';
import axios from "axios";
import Swal from "sweetalert2";
import { BsClipboardPlus } from "react-icons/bs";
import { BsTag } from "react-icons/bs";
import { BsCurrencyRupee } from "react-icons/bs";
import { BsGrid } from "react-icons/bs";
import { BsCloudArrowUp } from "react-icons/bs";
import { BsPlusCircle } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa";

const Schema: any = yup.object().shape({
  title: yup.string().required(),
  price: yup.string().required(),
  category: yup.string().required(),
  pic: yup.mixed()
})

const CreateProduct = () => {
  const { register, handleSubmit, formState: { errors }, }: any = useForm({ resolver: yupResolver(Schema), });
  const handleRegister = async (data: any) => {
    const formData = new FormData();
    formData.append('title', data.title)
    formData.append('price', data.price)
    formData.append('category', data.category)
    formData.append('pic', data.pic[0])
    try {
      const token: any = JSON.parse(localStorage.getItem('token') as any)
      const res = await axios.post('http://localhost:3000/add-product', formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      if (res.data?.success) {
        Swal.fire({
          title: "Create product",
          text: res?.data?.message,
          icon: "success"
        })

      } else {
        Swal.fire({
          title: "Create product",
          text: res?.data?.message,
          icon: "error"
        })
      }
    } catch (err) {
      Swal.fire({
        title: "Create product",
        text: "Internal server Error",
        icon: "error"
      })
    }

  };


  return (

    <>
      <div className="create-page">
        <div className="row">
          <div className="col-sm-7 col-md-6 col-lg-5 mx-auto mt-4">

            <div className="create-card">

              {/* Heading */}
              <div className="create-heading">
                <div className="create-icon">
                  <BsClipboardPlus />
                </div>

                <h2><span>#CreateTask</span> Form</h2>
                <p>Enter your product details to create a new task</p>
              </div>

              <form onSubmit={handleSubmit(handleRegister)}>

                {/* Title */}
                <div className="create-group">
                  <label>Product Name</label>
                  <div className="create-input">
                    <BsTag />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter product name"
                      {...register('title')}
                    />
                  </div>
                  {errors.title?.message && (
                    <p className="create-error">{errors.title.message}</p>
                  )}
                </div>

                {/* Price */}
                <div className="create-group">
                  <label>Product Price</label>
                  <div className="create-input">
                    <BsCurrencyRupee />
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter product price"
                      {...register('price')}
                    />
                  </div>
                  {errors.price?.message && (
                    <p className="create-error">{errors.price.message}</p>
                  )}
                </div>

                {/* Category */}
                <div className="create-group">
                  <label>Product Category</label>
                  <div className="create-input">
                    <BsGrid />

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter product category"
                      {...register('category')}
                    />
                  </div>
                  {errors.category?.message && (
                    <p className="create-error">{errors.category.message}</p>
                  )}
                </div>

                {/* Image */}
                <div className="create-group">
                  <label>Product Image</label>
                  <div className="create-file">
                    <BsCloudArrowUp />

                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      {...register('pic')}
                    />
                  </div>
                  <small>Upload JPG, PNG or WEBP image</small>

                  {errors.pic?.message && (
                    <p className="create-error">{errors.pic.message}</p>
                  )}
                </div>

                {/* Button */}
                <button type="submit" className="create-submit">
                  <BsPlusCircle className="me-2" />
                  Create Product
                  <FaArrowRight className="ms-2" />
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>
    </>

  )
}

export default CreateProduct
