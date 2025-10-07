import { Suspense, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Flex } from 'antd'
import Login from './page/student/Login'
import Home from './page/Home'
import Header from './components/ui/Header'
import PageNotFound from './components/ui/PageNotFound'
import { Toaster } from 'react-hot-toast'
import ClassCode from './page/ClassCode'
import StudentSidebar from './components/student/StudentSidebar'
import StudentDasboard from './page/student/StudentDashboard'
import StudentAssignment from './page/student/StudentAssignment'
import StudentPath from './page/student/StudentPath'
import StudentCourses from './page/student/StudentCourses'
import StudentProfile from './page/student/StudentProfile'
import CourseDetail from './page/student/CourseDetail'
import TeacherDashboard from './page/teacher/TeacherDashboard'
import ClassDetail from './page/teacher/ClassDetail'
import AssignmentDetail from './components/teacher/AssignmentDetail'
import TeacherSidebar from './components/teacher/TeacherSidebar'
import ParentSidebar from './components/parent/ParentSidebar'
import ParentDasboard from './page/parent/ParentDashboard'
import OrganizationSidebar from './components/organization/OrganizationSidebar'
import OrganizationDashboard from './page/organization/OrganizationDashboard'
import Department from './page/organization/Department'
import MainCourses from './page/teacher/MainCourses'
import CourseDetails from './page/teacher/CourseDetails'
import RegisterParent from './page/parent/RegisterParent'
import MainLogin from './page/MainLogin'
import Register from './page/student/Register'
import LoginTeacher from './page/teacher/LoginTeacher'
import RegisterTeacher from './page/teacher/RegisterTeacher'
import LoginParent from './page/parent/LoginParent'
import LoginOrganization from './page/organization/LoginOrganization'
import RegisterOrganization from './page/organization/RegisterOrganization'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Flex>
      <BrowserRouter>
        {/* <Suspense fallback={<Flex className="flex-col items-center justify-center px-20 py-[12rem] ">
          <img
            effect="opacity"
            src='/loading.gif'
            loading="lazy"
            className="w-[366px] sm:mx-12 ml-2"
            alt="loading"
          />
          </Flex>}> */}
        <Routes>
          {/* <Route path='/' element={<Loader />} /> */}
          <Route element={<Header />}>
            <Route path='/' index element={<Home />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student" element={<StudentSidebar />}>
            <Route index element={<StudentDasboard />} />
            <Route path="path" element={<StudentPath />} />
            <Route path="courses" element={<StudentCourses />} />
            <Route path="assignments" element={<StudentAssignment />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="course/:id" element={<CourseDetail />} />
          </Route>
          <Route path="/loginTeacher" element={<LoginTeacher />} />
          <Route path="/registerTeacher" element={<RegisterTeacher />} />
          <Route path="/teacher" element={<TeacherSidebar />}>
            <Route path="teacher-path" element={<StudentPath />} />
            <Route path="teacher-courses" element={<StudentCourses />} />
            <Route index element={<TeacherDashboard />} />
            <Route path="classes/:id" element={<ClassDetail />} />
            <Route path="courses/:id" element={<CourseDetails />} />
            <Route path="course" element={<MainCourses />} />
            <Route path="assignment-detail/:id" element={<AssignmentDetail />} />
          </Route>
          <Route path="/loginParent" element={<LoginParent />} />
          <Route path="/registerParent" element={<RegisterParent />} />
          <Route path="/parent" element={<ParentSidebar />}>
            <Route index element={<ParentDasboard />} />
          </Route>
          <Route path="/loginOrganization" element={<LoginOrganization />} />
          <Route path="/registerOrganization" element={<RegisterOrganization />} />
          <Route path="/organization" element={<OrganizationSidebar />}>
            <Route path="courses-paths" element={<StudentPath />} />
            <Route path="courses-list" element={<StudentCourses />} />
            <Route index element={<TeacherDashboard />} />
            <Route path="Organization-dashboard" element={<OrganizationDashboard />} />
            <Route path="department/:id" element={<Department />} />
          </Route>
          <Route path="/logins" element={<MainLogin />} />
          <Route path="/class-code" element={<ClassCode />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        {/* </Suspense> */}
      </BrowserRouter >
      <Toaster
        position="top-center"
        containerStyle={{ marginTop: '78px' }}
        toastOptions={{
          success: {
            duration: 5000,
            iconTheme: {
              primary: '#00C000',
              secondary: '#ffffff',
            },
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: '16px',
            maxWidth: '500px',
            padding: '16px 24px',
            color: 'var(--color-grey-700)',
          },
        }}
      />
    </Flex >
  )
}

export default App
