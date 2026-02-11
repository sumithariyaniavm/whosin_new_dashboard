import { Fragment } from "react"
import PageTitle from "../../layouts/PageTitle"
import { Link } from "react-router-dom";
import { useState } from "react";
import { SVGICON, IMAGES } from "../../constant/theme";
import WeeklySalesBarChart from "../../components/dashboard/WeeklySalesBarChart";
import HandleOrderChart from "../../components/dashboard/handleordrchar";
import HandleMarketShare from "../../components/dashboard/handlemarketshare";
import SalesChart from "./Components/SalesChart";
import DatePicker from 'react-datepicker';
import Select from 'react-select';
import Collapse from 'react-bootstrap/Collapse';

const options = [
    { value: '0', label: 'Select Status' },
    { value: '1', label: 'Published' },
    { value: '2', label: 'Draft' },
    { value: '3', label: 'Trash' },
    { value: '4', label: 'Private' },
    { value: '5', label: 'Pending' }
]

function SalesReport() {

    const [open, setOpen] = useState(true);
    const [open2, setOpen2] = useState(true);

    // const [deleteItem, setDeleteItem] = useState(tableData);
    const handleDelete = ind => {
        setDeleteItem(oldValues => {
            return oldValues.filter((_, i) => i !== ind)
        })
    }
    const [startDate, setStartDate] = useState(new Date());

    // const chackboxFun = (type) => {
    //     setTimeout(() => {
    //         const motherChackBox = document.querySelector(".home-check");
    //         const chackbox = document.querySelectorAll(".home-check1");
    //         for (let i = 0; i < chackbox.length; i++) {
    //             const element = chackbox[i];
    //             if (type === "all") {
    //                 if (motherChackBox.checked) {
    //                     element.checked = true;
    //                 } else {
    //                     element.checked = false;
    //                 }
    //             } else {
    //                 if (!element.checked) {
    //                     motherChackBox.checked = false;
    //                     break;
    //                 } else {
    //                     motherChackBox.checked = true;
    //                 }
    //             }
    //         }
    //     }, 100);
    // };
    // const [data, setData] = useState([...hometabledata]);
    // const [sortConfig, setSortConfig] = useState({ key: 'workstation', direction: 'ascending' });

    // const sortData = (key) => {
    //     let direction = 'ascending';
    //     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
    //         direction = 'descending';
    //     }
    //     const sortedData = [...data].sort((a, b) => {
    //         if (a[key] < b[key]) {
    //             return direction === 'ascending' ? -1 : 1;
    //         }
    //         if (a[key] > b[key]) {
    //             return direction === 'ascending' ? 1 : -1;
    //         }
    //         return 0;
    //     });
    //     setData(sortedData);
    //     setSortConfig({ key, direction });
    // };
    return (
        <>
            <div className="page-head">
                <div className="row">
                    <div className="col-sm-6 mb-sm-4 mb-3">
                        <h3 className="mb-0">Good Morning, Franklin Jr.</h3>
                        <p className="mb-0">Here’s what’s happening with your store today</p>
                    </div>
                    <div className="col-sm-6 mb-4 text-sm-end">
                        <Link to={"#"} className="btn btn-outline-secondary">Add Task</Link>
                        <Link to={"#"} className="btn btn-primary ms-2">New Project</Link>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-xl-12">
                    <div className="row">
                        <div className="col-xl-3 col-lg-6">
                            <div className="card ic-chart-card">
                                <div className="card-header d-block border-0 pb-0">
                                    <div className="d-flex justify-content-between">
                                        <h6 className="mb-0">Weekly Sales</h6>
                                        <span className="badge badge-sm badge-success light">+2.7%</span>
                                    </div>
                                    <span className="data-value">$92k</span>
                                </div>
                                <div className="card-body p-0">
                                    <div id="handleWeeklySales" className="chart-offset">
                                        <WeeklySalesBarChart />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6">
                            <div className="card ic-chart-card">
                                <div className="card-header d-block border-0">
                                    <div className="d-flex justify-content-between">
                                        <h6 className="mb-0">Total Order</h6>
                                        <span className="badge badge-sm badge-info light">+7.2%</span>
                                    </div>
                                    <span className="data-value">$34.2k</span>
                                </div>
                                <div className="card-body p-0 pb-3">
                                    <div id="handleOrderChart">
                                        <HandleOrderChart />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6">
                            <div className="card ic-chart-card">
                                <div className="card-header d-block border-0 pb-0">
                                    <div className="d-flex justify-content-between">
                                        <h6 className="mb-0">Market Share</h6>
                                        <span className="badge badge-sm badge-success light">80%</span>
                                    </div>
                                    <span className="data-value">20M</span>
                                </div>
                                <div className="card-body d-flex align-items-center justify-content-between py-2 pe-1">
                                    <div className="clearfix">
                                        <div className="d-flex align-items-center mb-2">
                                            {SVGICON.starblue}
                                            <span className="text-dark fs-13">Mobile</span>
                                        </div>
                                        <div className="d-flex align-items-center mb-2">
                                            {SVGICON.stargreen}
                                            <span className="text-dark fs-13">Laptop</span>
                                        </div>
                                        <div className="d-flex align-items-center mb-2">
                                            {SVGICON.stargrey}
                                            <span className="text-dark fs-13">Cloths</span>
                                        </div>
                                    </div>
                                    <div id="handleMarketShare">
                                        <HandleMarketShare />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6">
                            <div className="card ic-chart-card">
                                <div className="card-header d-block border-0 pb-0">
                                    <div className="d-flex justify-content-between">
                                        <h6 className="mb-0">New Customer</h6>
                                        <span className="badge badge-sm badge-success light">15%</span>
                                    </div>
                                    <span className="data-value">1.2K</span>
                                </div>
                                <div className="card-footer border-0 mt-auto">
                                    <h6>Today Customer</h6>
                                    <ul className="avtar-list">
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar1} /></li>
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar2} /></li>
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar3} /></li>
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar4} /></li>
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar5} /></li>
                                        <li><img className="avatar avatar-circle borderd" src={IMAGES.avtar6} /></li>
                                        <li> <div className="avatar-label avatar-light avatar-circle">+4K</div> </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-xl-12">
                       <div className="filter cm-content-box box-primary">
                            <div className="content-title SlideToolHeader">
                                <div className="cpa"> <i className="fa-sharp fa-solid fa-filter me-2" /> Filter </div>
                                <div className="tools">
                                    <Link to={"#"} className={`SlideToolHeader ${open ? 'collapse' : 'expand'}`} onClick={() => setOpen(!open)}>
                                        <i className="fal fa-angle-up" />
                                    </Link>
                                </div>
                            </div>

                            <Collapse in={open}>
                                <div className="cm-content-body form excerpt">
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-xl-3 col-sm-6">
                                                <label className="form-label">Title</label>
                                                <input type="text" className="form-control mb-xl-0 mb-3" id="exampleFormControlInput1" placeholder="Title" />
                                            </div>
                                            <div className="col-xl-3  col-sm-6 mb-3 mb-xl-0">
                                                <label className="form-label">Status</label>
                                                <Select
                                                    isSearchable={false}
                                                    options={options} className="custom-react-select"
                                                />
                                            </div>
                                            <div className="col-xl-3 col-sm-6">
                                                <label className="form-label">Date</label>
                                                <div className="input-hasicon mb-sm-0 mb-3 d-flex w-100 border form-control cmscalender">
                                                    <DatePicker
                                                        selected={startDate}
                                                        onChange={(date) => setStartDate(date)}
                                                        dateFormat="yyyy-MM-dd"
                                                        className="border-0 pt-2 bg-transparent clearallselect"
                                                    />
                                                    <div className="icon"><i className="far fa-calendar" /></div>
                                                </div>
                                            </div>
                                            <div className="col-xl-3 col-sm-6 align-self-end">
                                                <div className="mb-1">
                                                    <button className="btn btn-primary me-2" title="Click here to Search" type="button"><i className="fa fa-filter me-1" />Filter</button>
                                                    <button className="btn btn-danger light" title="Click here to remove filter" type="button">Remove Filter</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Collapse>
                        <SalesChart />
                    </div>
                </div>
            </div>
        </>
    )
}

export default SalesReport