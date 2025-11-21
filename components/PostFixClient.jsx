"use client";
import React, { useState } from 'react'
import { Field, Form, Formik, ErrorMessage } from 'formik';
import { FaPaperPlane } from "react-icons/fa";
import * as Yup from 'yup';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/config/firebaseconfig';
import { FiLoader } from "react-icons/fi";
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  // border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const PostFixClient = ({ session }) => {

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [loading, setLoading] = useState(false);
  
  const initialValues = {
    error: "",
    fix: "",
    category: "",
    name: ""
  }

  const validationSchema = Yup.object({
    error: Yup.string().required('This is a required field'),
    fix: Yup.string().required('This is a reqiured field'),
    category: Yup.string().required('This is a required field'),
    name: Yup.string().required('This is a required field')
  })


  return (
    <main className='min-h-dvh'>
      <section className='space-y-10'>
        <div className='border h-50 bg-[url("/bg.jpg")] bg-norepeat bg-center bg-cover'>
          <div className='h-50 bg-black/70 text-white flex flex-col items-center justify-center gap-3 p-3'>
            <h1 className='text-3xl font-semibold text-center'>Got an issue? Post it here.</h1>
            <h1 className='text-3xl font-semibold text-center'>Got a fix? Share it here.</h1>
          </div>
        </div>
        <div className='lg:w-1/3 mx-auto max-lg:p-3'>
          <Formik initialValues={initialValues} validationSchema={validationSchema}
            onSubmit={async (values,{resetForm}) => {
              try {
                setLoading(true)
                // console.log(values,);
                const postobject = {
                  author: session.user.name,
                  img: session.user.image,
                  uid: session.user.email,
                  timestamp: new Date().toLocaleDateString(),
                  ...values
                }
                console.log(postobject);
                const docRef = await addDoc(collection(db, "fixlog"), postobject)
                console.log("Document written with ID: ", docRef.id);
                resetForm();
                handleOpen();
              } catch (error) {
                console.error("An error occurred", error)
                alert("An error occurred. Try again later.")
              } finally {
                setLoading(false)
              }
            }}
          >
            <Form className='flex flex-col gap-3'>
              <div className='flex flex-col gap-1'>
                  <Field 
                   className='border border-gray-300 outline-none p-2 rounded-md' 
                   placeholder='Error Name...'
                   name='name' />
                 <ErrorMessage 
                   name='name' 
                   component={"p"} 
                   className='text-xs text-red-600' 
                />
              </div>
              <div className='flex flex-col gap-1'>
                <Field 
                 className='border border-gray-300 outline-none p-2 rounded-md' 
                 placeholder='Error Message...'
                 as='textarea' 
                 rows='5' 
                 name='error' 
                />
                <ErrorMessage 
                 name='error' 
                 component={"p"} 
                 className='text-xs text-red-600' 
                />
              </div>
              <div className='flex flex-col gap-1'>
                <Field 
                 className='border border-gray-300 outline-none p-2 rounded-md' 
                 placeholder='Possible fix...'
                 as='textarea' 
                 rows='5' 
                 name='fix' />
                <ErrorMessage 
                 name='fix' 
                 component={"p"} 
                 className='text-xs text-red-600' 
                />
              </div>
              <div className='flex flex-col gap-1'>
                <Field 
                 className='p-2 rounded-md border border-gray-300 outline-none' 
                 placeholder='Category...' 
                 name='category' />
                <ErrorMessage 
                 name='category' 
                 component={"p"} 
                 className='text-xs text-red-600' 
                />
              </div>
              <button
                type='submit'
                className='outline-none bg-blue-600 text-white p-2 rounded-md flex items-center justify-center
                 hover:bg-blue-700 transition-colors duration-200'
              >
                {
                  loading ? <FiLoader className='text-xl animate-spin'/> :
                    <span className='flex items-center gap-3 justify-center'>
                      <FaPaperPlane />
                      <span>Post</span>
                    </span>
                }
              </button>
            </Form>
          </Formik>
        </div>
      </section>

      <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
           Submitted
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Error logged and fix published. Sharing knowledge makes debugging faster for everyone.
          </Typography>
        </Box>
      </Modal>
    </div>
    </main>
  )
};

export default PostFixClient;
