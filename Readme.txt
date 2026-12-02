+ Overview:

    tools: vscode, chrome, node js, github, 
    frontend: html, css, js, reactjs, bootstrap, materialui
    backend: nodejs, express js, 
    db: mongodb
    testing: jest
    deploy: aws or others, 


You can access the complete project code from here :
https://github.com/apna-college/Zerodha [Final Code]
https://github.com/apna-college/zerodha-clone [Branch wise commits]
[Please do not create any issues/PRs in this project]


+ Setting up proj: 

create backend folder inmain folder
1. install node js in window
2. npx create-react-app frontend: run this cmd
3. cd frontend
4. npm start


+ Defaults files and folder in frontend:

1. del readme.md file
2. del favicon.ico
3. remove the unnecessary line of code nd comments from index.html
4. del all files from public/src and only keep index.css and index.js
5. import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <div>
      <h1>Hello</h1>
    </div>
  </React.StrictMode>
);

keep this as index.js



+ identifying major components:

1.  cd frontend
2. git add .
3. git commit -m "initial commit"
4. it checkout -b project-structure: create new branch


+ Structuring landing page:

1. create landing_page fol in source and then subfolder
2. in home fol make components files .js
3. make the components file .js for all sub folder i.e home, about, priceing, products, signup and etc
4. make sure navbar.js, footer.js and Openaccoutn.js are the universal as it need everywhere
2. git add .
3. git commit -m "initial commit"
4. it checkout -b home-component: create new branch


+ Home components:

Part 1:-

install simple react snippets: prov shortcut for react
1. create all the fucntion for every component
2. wrap all comp in homepage.js main comp

Part 2:-

1. import bootstrap and icon in index.html and download all images in folder assests

Part 3:-

1. start with hero comp
2. awards comp

Part 4:-

1. stats comp
2. pricing
3. education


+ navbar, Openaccoutn, footer (common):

1. navbar
2. Openaccoutn
3. footer

+ Setting up react router: 

1. install npm i react-router-dom
2. index.js
3. import browserrouter, routes, route from dom
4. after that change to navbar page instead of a href use link to()
5. make the notfound in landing_page
6. then index.js and make * path for not found


+ About:

1. hero.js
2. team.js


+ Product: 

1. Hero
2. leftsection.js
3. rightsection.js
4. universe


+ pricing component:

1. brokerage
2. hero


+ support page:

1. ticket
2. hero


+ Exploring the Dashboard:

+ Creating the Dashboard:

1. download the dashboard folder from te github link in component
2. go to dashboard fol
3. npm install - install node_modules
4. run the npm start react proj


+ setup dashboard menu:

1. see index.js 1st to recognize the workflow
2. add path="/*" * in index.js in path
3. go to menu.js add logo
4. import usestate in menu.js
5. import link from react router dom
6. make the 2 var of use state and set to 0/false
7.   const handleMenuClick = (index) => {
    setSelectedMenu(index);
  }; to change the menu 

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  }; to toggle the handle profile we use ! not operator to toggle

8.   const menuClass = "menu";
  const activeMenuClass = "menu selected";

  add these to classes in menu.js

9. <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>


            implement this logic and inc by 1 the handleMenuClick()
          

+ adding data holding and position:

1. go to Holding.js import holding from data/data.js
2. 
      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {allHoldings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>

3. go to postion.js

4. import React from "react";

import { positions } from "../data/data";

const Positions = () => {
  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {positions.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;


same as holdings.js logic

in both the .js file we jsut import the data from data/data.js and making the table tag and making row (tr) and loop the data using index and just print the data


+ Watchlist component:

Part 1:-

1. use material UI: we use specifically for react
2. npm install @mui/icons-material @mui/material @emotion/react @emotion/styled
3. go to Watchlist.js
4. import { Tooltip, Grow } from "@mui/material";

tooltip and grow is use the show the text and icon once hover

5. import { watchlist } from "../data/data";

6.   <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul> call the fns

      <WatchListItem stock={stock} key={index} />;  create new omponent

Part 2:-

1. make the WatchListItem component for stock as prop
2. make the var using usetart as false
3. make mouseenter fns
4. make mouseexit fns
5. ret list item
6. import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

Part 3:-

1. makeing watchlistaction comp

return (
    <span className="actions">
      <span>
        <Tooltip
        // prop of toolti
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleBuyClick}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};



+ Setting up mongodb:

1. go to mongodb.com
2. signin
3. create new proj
4. click create in deployment page
5. click free opt
6. click aws
7. mumbai
6. name cluster name
7. after submiting
8. create usernaame & pass
9. ip address = 0.0.0.0/0 - add entry
10. finis n close


malkitsinghsalas1902_db_user - user name
bwO4fNHhZOJ14Wc1 - pass


+ connect mongodb:

Part 1:-

1. go to backend folder cd backend
2. npm init
3. in package.json remove this
      "test": "echo \"Error: no test specified\" && exit 1"
        and add
        "start": "nodemon index.js"
4. npm i -D nodemon - nde-modules are installed
5. intall all packages - npm i express body-parser cors dotenv mongoose passport passport-local passport-local-mongoose
6. create index.js
7. run npm start

Part 2:-

1. create .env file
2. go to cluster in mongo.com
3. click connect
4. select node.js
5. copy link`
6. connect mongodb by pasting the link to .env file and chaneing the pass provided by mongo.com and after net/ write zerodha.
7. req dotenv
8. req mongoose
9. const PORT = process.env.PORT || 3000;
const url = process.env.MONGO_URL;
10. app.listen(PORT, ()=>{
    console.log("App started");
    mongoose.connect(url);
    console.log("DB connected");
});

start express server and connect to db


+ Creating schemas and modules

1. schemas and model folder
2. in schemas/ create HoldingSchema.js
3. req schema class
4. create new schema and spcify the datatype 
5. module.exports = {HoldingSchema}

6. go to models/ create HoldingModels.js
7. import model
8. import HoldingSchema
9. create new model and name the model
10. export model

11. create same for order and position


+ Holdings starter data:

1. create temp route
2. import hlding model
3. iterate each holding
4. create holding and save holdings
5. after adding the dummy data commet the code
6. do same for position data



+ Testing api endpoints:

1. install thunder client  (alt opt is postman but thunder client will work without signin)
2. icon pop in vs code below extension
3. new req
4. add localhost link
5. then send


+ Fetch data from endpoints:

1. make .get for allHoldings fetch the data nd ret the json format
2. do same for all position
3. go to holding.js
4. usestate, useeffect
5. make variable called allHoldings, setallhodling 
6. useeffect(()=>{

},[])   []bcoz useeffect should run 1 time

7. import axios
8. within useeffect use axios and pass the local url
9. comment down the import data/data.js

10. go to dashboard npm i axios
11. go to dashboard npm start
12. go to backend npm start
13. import bodyparser, cors and use the cors and bodyparser in index.js


+ CRUD from dashboard:

1. create butactionwindow and generalcontext.js in dashboard
2. go to backend/index and route \
3. import ordermodel
4. write the neworder api5
5. go to buyactionwindow
6. make 2 variable using usestate


+ authentication:

1. do by own


+ Plottin graph with chart.js:

1. react-chartjs-2.js.org - website -> go to live eg -> vertical bar chart
2. npm install --save chart.js reacht-chartjs-2
3. create verticalgraph.js in component folder
4. go to holdings.js
5. call for verticalgraph
6. create the lable for all the sholdings as subarr
7. make the data fns
8. run the app
9. now create dhoughnoutchar.js in components paste code
10. call dhoughnoutchar in watchlist.js


+ Exploring stock market live apis:

1. NSE india site: paid data
2. upstox.com/uplink: paid
3. marketstack.com: for international market not for india
4. finnhub.io: limited time free key
5. alphavantage.co: one time free key


for now we will not work with api live data as it project practice we use dummy data in db

now we have done with development


+ How testing work:

1. every developer test for diff react proj or every components
2. manual testing is done initailly for every component
3. automated testing is done for exitsing already tested component: here the script is written and browser test in backend automatically
4. we use framework called jest
5. visit jestjs.io
6. visit doc and explore more
7. now we write script for hero section


+ Unit testing with JEST: 

1. create test folder in frontend/src
2. create Hero.test.js
3. write code
4. cd frontend -> npm test

+ Deployment in AWS:

1. create aws account
2. go to amplify (ec2 is alt but older version)
3. 


