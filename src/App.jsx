import { useState, useEffect } from 'react'
import { getdata, deletedata } from './component/services';
import FormSection from './component/FormSection';
import './App.css'
import Card from './component/Card';

function App() {
  const [data, setData] = useState([]);
  const [updateData , setUpdateData] = useState({});
  //get data from API
  const getter = async () => {
    const response = await getdata();
    setData(response.data);
  }
 //delete data from api and appear in UI
  const deleteDataParent = (id) => {
    //we should get data from api instead of doing this while working with actual API ;
    // getter();
    console.log(deletedata(id)) ;
    const afterDeletingData = data.filter((e)=>{
        return e.id != id;
    })
    setData(afterDeletingData);
    
  }

const handleEditParent = (e) => {
  // console.log("edit btn clicked ", e);

  setUpdateData({
    title: e.title,
    body: e.body,
    id: e.id
  });

}
useEffect(() => {
    getter();
},[])

  return (
    <>
      <div className="container-fluid">
        <FormSection data={data} setData={setData} updateData={updateData}  setUpdateData={setUpdateData}/>
      </div>

      <div className="container">
        <div className="row">
          {
            data.map((e) => {
              return (
                <div key={e.body} className="col-4 ">
                  <Card data={e} setData={setData} handleDelete={()=>deleteDataParent(e.id)} 
                  handleEdit={()=>handleEditParent(e)}
                  // key={e.body} 
                   id={e.id} title={e.title} body={e.body} />
                </div>
              )

            })
          }
        </div>
      </div>
    </>
  )
}

export default App
