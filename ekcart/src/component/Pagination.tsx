import axios from "axios";
import { useEffect, useState } from "react"

const Pagination = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(2);
  const [data, setData] = useState([])
  const [totalPage, setTotalPage] = useState(1)
  const [totalRecords, setTotalRecords] = useState(0)
  useEffect(() => {
    fetchData()
  }, [limit, page, search])

  const fetchData = async () => {

    const token: any = JSON.parse(localStorage.getItem('token') as any)
    const res = await axios.get(`http://localhost:3000/get-pagination?limit=${limit}&page=${page}&search=${search}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    setData(res.data.result.data);
    setTotalPage(res.data.result.totalPage)
    setTotalRecords(res.data.result.totalRecord)
  }


  return (

    <div className="container-fluid product-page">
      <div className="row">
        <div className="col-sm-11 mx-auto mt-5">

          <h2 className="text-center fw-bold mb-4 page-title">
            Search & Filter With <span>Pagination</span>
          </h2>

          {/* Search */}
          <div className="search-box mb-4">
            <i className="bi bi-search"></i>
            <input
              onChange={(e) => setSearch(e.target.value)}
              className="form-control"
              type="text"
              placeholder="Search product by name..."
            />
          </div>

          {/* Table */}
          <div className="table-card">

            <div className="table-responsive product-table-wrapper">
              <table className="table product-table mb-0">

                <thead>
                  <tr>
                    <th>Sr No.</th>
                    <th>Product Title</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Product Image</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((item: any, ind) => {
                    return (
                      <tr key={item._id}>
                        <td>
                          <span className="sr-badge">
                            {(page - 1) * limit + ind + 1}
                          </span>
                        </td>

                        <td className="product-name">{item.title}</td>

                        <td>
                          <span className="price-text">₹{item.price}</span>
                        </td>

                        <td>
                          <span className="category-badge">
                            {item.category}
                          </span>
                        </td>

                        <td>
                          <img
                            className="product-img"
                            src={`http://localhost:3000/img/${item.pic}`}
                            alt="Product"
                          />
                        </td>

                        <td>
                          <div className="d-flex justify-content-center gap-2">
                            <button className="action-btn edit-btn">
                              <i className="bi bi-pencil-square"></i> Edit
                            </button>

                            <button className="action-btn delete-btn">
                              <i className="bi bi-trash3"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {data.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-5">
                        <i className="bi bi-inbox fs-1 text-secondary"></i>
                        <p className="text-secondary mt-2 mb-0">
                          No products found
                        </p>
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination-premium d-flex align-items-center flex-nowrap p-3">

              <div className="record-info text-nowrap">
                <span>Showing</span>
                <strong>{totalRecords === 0 ? 0 : (page - 1) * limit + 1} - {Math.min(limit * page, totalRecords)}</strong>
                <span>of</span>
                <strong>{totalRecords}</strong>
              </div>

              <select
                onChange={(e: any) => {
                  setLimit(e.target.value);
                  setPage(1);
                }}
                value={limit}
                className="form-select premium-select"
              >
                <option value="2">2 Rows</option>
                <option value="3">3 Rows</option>
                <option value="5">5 Rows</option>
              </select>

              <div className="d-flex align-items-center ms-auto gap-2">

                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page == 1}
                  className="premium-btn prev"
                >
                  <i className="bi bi-chevron-left"></i> Prev
                </button>

                <div className="page-indicator">{page}</div>

                <button
                  onClick={() => setPage(page + 1)}
                  disabled={totalPage == page}
                  className="premium-btn next"
                >
                  Next <i className="bi bi-chevron-right"></i>
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

  )
}

export default Pagination
