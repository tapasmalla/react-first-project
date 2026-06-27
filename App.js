// <h1>Hello World from React</h1>
// const heading = React.createElement("h1", {id:"header", abc:"xyz"}, "Hello World from React");

//------------------------------------//

/**
 * <div id="parent">
 *      <div id="child">
 *          <h1>I am H1 tag</h1>
 *      </div>
 * </div>
 * 
 */

// const heading = React.createElement("div", {id: "parent"}, 
//     React.createElement("div", {id: "child"}, 
//         React.createElement("h1", {}, "I am H1 tag")
//     )
// );

//------------------------------------//
/**
 * <div id="parent">
 *      <div id="child">
 *          <h1>I am H1 tag</h1>
 *          <h2>I am H2 tag</h2>
 *      </div>
 * </div>
 * 
 */

// const heading = React.createElement("div", {id: "parent"}, 
//     React.createElement("div", {id: "child"}, [
//         React.createElement("h1", {}, "I am H1 tag"),
//         React.createElement("h2", {}, "I am H2 tag")
//     ])
// );

//------------------------------------//
/**
 * <div id="parent">
 *      <div id="child1">
 *          <h1>I am H1 tag</h1>
 *          <h2>I am H2 tag</h2>
 *      </div>
 *      <div id="child2">
 *          <h1>I am H1 tag</h1>
 *          <h2>I am H2 tag</h2>
 *      </div>
 * </div>
 * 
 */

const heading = React.createElement("div", {id: "parent"}, [
    React.createElement("div", {id: "child1"}, [
        React.createElement("h1", {}, "I am H1 tag"),
        React.createElement("h2", {}, "I am H2 tag")
    ]),
    React.createElement("div", {id: "child2"}, [
        React.createElement("h1", {}, "I am H1 tag"),
        React.createElement("h2", {}, "I am H2 tag")
    ]),
]);


console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);