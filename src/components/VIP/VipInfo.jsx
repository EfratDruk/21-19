import React from 'react'

export default function VipInfo(props) {
    let items=props.items;
    return(
   <>
            <div className="container">
                <h2 className="text-center my-3">Vip List</h2>
                <div className="row">
                    {items.length > 0 ? (
                        items.map((item) => (
                            <div key={item.id} className="card m-2 col-md-4" style={{ width: "18rem" }}>
                                <img src={item.image} className="card-img-top" alt={item.name} />
                                <div className="card-body">
                                    <h5 className="card-title">{item.name}</h5>
                                    <p className="card-text">
                                        Worth: {item.worth} <br />
                                        Source: {item.source} <br />
                                        Country: {item.country} <br />
                                        Birth year: {item.birth_year}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ width: "5rem", height: "5rem" }} className="spinner-border text-primary" role="status">
                            <span className="sr-only"></span>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}