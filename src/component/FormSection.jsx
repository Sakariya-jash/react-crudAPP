import React, { useEffect } from 'react'
import { useState } from 'react'
import { postdata , updatePost } from './services';


const FormSection = ({data , setData , updateData, setUpdateData}) => {
       const [newData , setNewData] = useState({
        title : "",
        body: " "
        })
    //    console.log("comes from parent " , data);

       const handleTitleField = (e) => {
           setNewData(pre => {
            return {...pre , title : e.target.value}
           }

           
        );   
        }
        const handleBodyField = (e) => {
            setNewData(pre => {
                return { ...pre , body: e.target.value}
            });
            // newData.body = e.target.value;
        }

        const updatePostData = async() => {
            const id = updateData.id;
            const res = await updatePost(id,newData);
            const jas = data.filter((e)=>{
                return e.id === id
            })
            setData((pre)=>{
                return pre.map((e)=>{
                        return e.id === updateData.id ? res.data :  e;
                })
            })
            {data.map(()=>{

            })}

        }
        
       const handleSubmit = async(e) => {
           e.preventDefault();
           if(Object.keys(updateData).length === 0){ 
             const res = postdata(newData);
             setData([...data,newData]);
             setNewData({
                title: "",
                body:""
             })}
            else{
                updatePostData();
            }


        }


       useEffect(()=>{
        updateData && 
           setNewData({
            title:updateData.title || " ",
            body:updateData.body || " "
           }); 
       },[updateData])

    return (
        <>
            <div className="container mt-4 px-4">
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input type="text" 
                        className="form-control" 
                        placeholder=" Title " 
                        value={newData.title}
                        onChange={handleTitleField}
                        />
                        <input type="text" 
                        className="form-control" 
                        placeholder="Body"
                        value={newData.body}
                        onChange={handleBodyField}
                        />
                        <button className="btn btn-outline-secondary px-4" type="submit"> { Object.keys(updateData).length===0 ? "Add" : "Edit"} </button>
                    </div>
                </form>
            </div>
        </>
    )
};

export default FormSection
