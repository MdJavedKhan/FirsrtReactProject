import { Fragment, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";
import ListGroup from "./components/ListGroup";
import { itemsData } from "./itemsData";
import { computeStyles } from "@popperjs/core";

function App() {
  const [data, setData] = useState([]);

  const [name, setName] = useState();
  const [brand, setBrand] = useState();
  const [category, setCategory] = useState();
  const [price, setPrice] = useState();
  const [isUpdate, setIsUpdate] = useState(false);
  const [selectedId, setSelectedId] = useState();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setData(itemsData);
  }, []);

  const handleEdit = (id) => {
    const dt = data.filter((item) => item.id === id);
    if (dt != undefined) {
      setIsUpdate(true);
      setName(dt[0].name);
      setBrand(dt[0].brand);
      setCategory(dt[0].category);
      setPrice(dt[0].price);
      setSelectedId(id);
      setShowForm(true);
    }
  };

  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("Are you sure?")) {
        const dt = data.filter((item) => item.id != id);
        setData(dt);
      }
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    const dt = [...data];
    const newObject = {
      id: dt.length + 1,
      name: name,
      brand: brand,
      category: category,
      price: price,
    };

    dt.push(newObject);
    setData(dt);
  };

  const handleUpdate = () => {
    const index = data
      .map((item) => {
        return item.id;
      })
      .indexOf(selectedId);

    const dt = [...data];
    dt[index].name = name;
    dt[index].brand = brand;
    dt[index].category = category;
    dt[index].price = price;

    console.log(dt[index].name);

    setData(dt);
    handleClear();
    setShowForm(false);
  };

  const handleClear = () => {
    setName("");
    setBrand("");
    setCategory("");
    setPrice("");
    setIsUpdate(false);
  };

  return (
    <>
     
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "10px",
          marginBottom: "10px",
        }}
      >
        <div>
          <label>
            Name:
            <input
              type="text"
              placeholder="enter the name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </label>
        </div>
        <div>
          <label>
            Brand:
            <input
              type="text"
              placeholder="enter the brand"
              onChange={(e) => setBrand(e.target.value)}
              value={brand}
            />
          </label>
        </div>
        <div>
          <label>
            Category:
            <input
              type="text"
              placeholder="enter the category"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            />
          </label>
        </div>
        <div>
          <label>
            Price:
            <input
              type="text"
              placeholder="enter the price"
              onChange={(e) => setPrice(e.target.value)}
              value={price}
            />
          </label>
        </div>
        <div>
          {!isUpdate ? (
            <button className="btn btn-primary" onClick={(e) => handleSave(e)}>
              Save
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => handleUpdate()}>
              Update
            </button>
          )}
          <button className="btn btn-danger" onClick={() => handleClear()}>
            Clear
          </button>
        </div>
      </div>
      <div>
        <table className="table table-hover">
          <thead>
            <tr>
              <td>Id</td>
              <td>Name</td>
              <td>Brand</td>
              <td>Category</td>
              <td>Price</td>
              <td>Edit/Delete</td>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.brand}</td>
                  <td>{item.category}</td>
                  <td>{item.price}</td>
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleEdit(item.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
