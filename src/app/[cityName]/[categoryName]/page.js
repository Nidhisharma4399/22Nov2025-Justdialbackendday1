import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default async function Page({ params }) {
    const { cityName, categoryName } = await params;
    console.log('City:', cityName, 'Category:', categoryName);
    
    return (
        <div className="bg-primary text-white">
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8 text-center">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center">
                                <li className="breadcrumb-item"><a href="#" className="text-white-50">Home</a></li>
                                <li className="breadcrumb-item"><a href="#" className="text-white-50">{cityName}</a></li>
                                <li className="breadcrumb-item active text-white">{categoryName}</li>
                            </ol>
                        </nav>
                        <h1 className="display-3 fw-bold mb-3">
                            {categoryName} in {cityName}
                        </h1>
                        <p className="fs-5 opacity-75">
                            Find the perfect {categoryName.toLowerCase()} options in {cityName}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}