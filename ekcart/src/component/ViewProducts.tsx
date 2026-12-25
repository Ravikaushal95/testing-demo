import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

const ViewProducts = () => {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  useEffect(() => {
    fetchData()
  }, [])
  const fetchData = async () => {
    const token = JSON.parse(localStorage.getItem('token') as any)
    const res = await axios.get('http://localhost:3000/get-product', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    setData(res.data.result)
  }

  const handleEdit = (item: any) => {
    navigate(`/edit-product/${item._id}`, { state: item })
  }
  const handlDelete = async (item: any) => {
    const isTrue = confirm('Are you sure want to delete ?')
    if (isTrue) {
      try {
        const token: any = JSON.parse(localStorage.getItem('token') as any)
        const res = await axios.delete(`http://localhost:3000/del-product/${item._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        if (res.data?.success) {
          Swal.fire({
            title: "Product Delete",
            text: res?.data?.message,
            icon: "success"
          })
        await  fetchData()
        }
        else {
          Swal.fire({
            title: "Product Delete",
            text: res?.data?.message,
            icon: "error"
          })
        }
      } catch (err) {
        Swal.fire({
          title: "Product Delete",
          text: "Internal server Error",
          icon: "error"
        })
      }
    }
  }
  return (
   
<>
  <div className="container-fluid product-list-page">
    <div className="row">
      <div className="col-sm-11 mx-auto mt-5">

        <div className="product-list-card">

          {/* Heading */}
          <div className="product-list-heading">
            <div>
              <h2>Product <span>Collection</span></h2>
              <p>Manage and organize all your products in one place.</p>
            </div>

            <div className="product-count">
              <i className="bi bi-box-seam"></i>
              <span>{data.length} Products</span>
            </div>
          </div>

          {/* Table */}
          <div className="table-responsive product-list-table-wrapper">
            <table className="table product-list-table mb-0">

              <thead>
                <tr>
                  <th>Sr No.</th>
                  <th>Product Details</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Product Image</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item: any, ind: number) => {
                  return (
                    <tr key={item._id}>
                      <td>
                        <span className="serial-number">
                          {ind + 1}
                        </span>
                      </td>

                      <td>
                        <div className="product-title">
                          {item.title}
                        </div>
                      </td>

                      <td>
                        <span className="product-price">
                          ₹{item.price}
                        </span>
                      </td>

                      <td>
                        <span className="category-badge">
                          {item.category}
                        </span>
                      </td>

                      <td>
                        <div className="product-image-box">
                          <img
                            src={`http://localhost:3000/img/${item.pic}`}
                            alt={item.title}
                          />
                        </div>
                      </td>

                      <td>
                        <div className="product-actions">
                          <button
                            onClick={() => handleEdit(item)}
                            className="edit-product-btn"
                          >
                            <i className="bi bi-pencil-square"></i>
                            Edit
                          </button>

                          <button
                            onClick={() => handlDelete(item)}
                            className="delete-product-btn"
                          >
                            <i className="bi bi-trash3"></i>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {data.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-5">
                      <i className="bi bi-inbox empty-icon"></i>
                      <h5 className="mt-2">No Products Found</h5>
                      <p className="text-muted mb-0">
                        Your product list is currently empty.
                      </p>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="product-list-footer">
            <span>
              <i className="bi bi-check-circle-fill"></i>
              Showing {data.length} products
            </span>

            <span className="footer-status">
              Product Management
            </span>
          </div>

        </div>
      </div>
    </div>
  </div>
</>

  )
}

export default ViewProducts
