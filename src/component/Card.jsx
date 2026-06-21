import React from 'react'

const Card = (props) => {
return (
        <div>
            <div className="card m-4" style={{width : '18rem' , height:'25rem'}}>
                <div className="card-body">
                    <p className="text-left">{props.id}</p>
                    <h5 className="card-title">{props.title}</h5>
                    {/* <p className="card-text">{props.body}</p> */}
                    <p className="card-text">{props.body}</p>
                    {/* <div className="d-flex justify-content-between m-2"> */}
                    <div className="d-flex justify-content-between m-2">
                    <button type="button" className="btn btn-primary" onClick={props.handleEdit}>
                        Edit</button>
                    {/* <button type="button" className="btn btn-primary" onClick={()=>{handleDelete(props.id)}}>Delete</button> */}
                    <button type="button" className="btn btn-primary" onClick={props.handleDelete}>Delete</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card