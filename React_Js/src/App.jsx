//<div> 
// import JSXTopics from "./28-10-2026/JSXTopics";
// import PropsState from "./28-10-2026/PropsState";
// import ComponentCommunication from "./28-10-2026/ComponentCommunication";
// import ReactEvents from "./29-10-2026/Events";
// import Practise from "./29-10-2026/Practise";
// import ReactForms from "./29-10-2026/Forms";
// import Lists from "./29-10-2026/Lists";
// import ContextAPI from "./02-11-2026/ContextAPI";
// import ReduxExample from "./03-11-2026/ReduxExample";
// import UserList from "./04-11-2026/components/UserList";
// import UserManagement from "./05-11-2026/components/UserManagement";
// import ContextRevision from "./06-11-2026/ContextRevision";
// import ReduxRevision from "./06-11-2026/06-11-2026"
// import RevisionContext from "./10-11-2026/RevisionContext";
// import UseReducerrevision from "./12-11-2026/UseReducerrevision";
// import ReducerPractice from "./13-11-2026/ReducerPractice";
// import ConditionalRendering from "./16-11-2026/ConditionalRendering";
// import UserList from "./17-11-2026/UserList";
// import DynamicForm from "./18-11-2026/DynamicForm";
// import CounterOne from "./23-11-2026/components/CounterOne";
// import CounterTwo from "./23-11-2026/components/CounterTwo";
// import StudentList from "./26-11-2026/components/StudentList";
// import NestedList from "./26-11-2026/components/NestedList";
// import StudentDetails from "./26-11-2026/components/StudentDetails";
// import CourseDetails from "./26-11-2026/components/CourseDetails";
// import LazyProfile from "./26-11-2026/components/LazyProfile";
// const LazyProfile = lazy(() = import("./26-11-2026/components/LazyProfile"));
// import Header from "./30-11-2026/components/Header";
// import StudentForm from "./30-11-2026/components/StudentForm";
// import StudentList from "./30-11-2026/components/StudentList";
// import UserList from "./02-12-2026/UserList";
// import ReduxCart from "./03-12-2026/components/ReduxCart";

import About from "./07-12-2026/pages/About";
import Dashboard from "./07-12-2026/pages/Dashboard";
import Home from "./07-12-2026/pages/Home";
import Login from "./07-12-2026/pages/Login";
import StudentDetails from "./07-12-2026/pages/StudentDetails";
import StudentList from "./07-12-2026/pages/StudentList";

// </div>

function App() {

   const [isLoggedIn, setIsLoggedIn] = useState(false);

    function handleLogin() {
        setIsLoggedIn(true);
    }

    function handleLogout() {
        setIsLoggedIn(false);
    }
  
    return (
    <div>
      {/* <JSXTopics />
      <PropsState />
      <ComponentCommunication /> */}
      {/* <ReactEvents /> */}
      {/* <ReactForms /> */}
      {/* <Practise /> */}
      {/* <Lists /> */}
      {/* <ContextAPI /> */}
      {/* <ReduxExample /> */}
      {/* <UserList /> */}
      {/* <UserManagement /> */}
      {/* <ContextRevision /> */}
      {/* <ReduxRevision.jsx /> */}
      {/* <RevisionContext />  */}
      {/* <UseReducerrevision /> */}
      {/* <ReducerPractice.jsx /> */}
      {/* <ConditionalRendering /> */}
      {/* <UserList /> */}
      {/* <DynamicForm /> */}
      {/* <CounterOne /> */}
      {/* <CounterTwo /> */}
      {/* <ReduxCart /> */}
      

      <Navbar
                isLoggedIn={isLoggedIn}
                onLogout={handleLogout}
            />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route
                    path="/students"
                    element={<StudentList />}
                />

                <Route
                    path="/students/:id"
                    element={<StudentDetails />}
                />

                <Route
                    path="/login"
                    element={
                        <Login onLogin={handleLogin} />
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<h2>404 - Page Not Found</h2>}
                />

            </Routes>
    

    </div>
  );
}

export default App;
