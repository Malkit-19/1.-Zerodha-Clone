
import React from "react";

function Universe() {
    return (
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>

                <p>
                    Extend your trading and investment experience even further
                    with our partner platforms.
                </p>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/smallcaseLogo.png" alt="Smallcase" className="universe-img"/>
                    <p className="text-muted">Thematic investment platform</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/streakLogo.png" alt="Streak" className="universe-img"/>
                    <p className="text-muted">Algo & strategy platform</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/sensibullLogo.svg" alt="Sensibull" className="universe-img"/>
                    <p className="text-muted">Options trading platform</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/zerodhaFundhouse.png" alt="Zerodha Fund House" className="universe-img"/>
                    <p className="text-muted">Asset management</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/goldenpiLogo.png" alt="GoldenPi" className="universe-img"/>
                    <p className="text-muted">Bonds trading platform</p>
                </div>

                <div className="col-4 p-3 mt-5">
                    <img src="Assets/dittoLogo.png" alt="Ditto" className="universe-img"/>
                    <p className="text-muted">Insurance platform</p>
                </div>

                <button
                    className="p-2 btn btn-primary fs-5 mb-5"
                    style={{ width: "20%", margin: "0 auto" }}
                >
                    Signup Now
                </button>
            </div>
        </div>
    );
}

export default Universe;
