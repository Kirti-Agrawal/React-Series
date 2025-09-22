import React from 'react'
import {  Controller } from 'react-hook-form'
import { Editor } from '@tinymce/tinymce-react';

// Two New : TinyMce Editor and Refrence - Two Options : Forward Hook  and second is Controller of React Hook Form


function RTE({ name, control, label, defaultValue = "" }) {

    return (
        <div className='w-full'>
            {label && <label className='block text-sm font-medium text-gray-700 mb-1'>{label}</label>
            }

            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Editor
                        initialValue={defaultValue}
                          apiKey='dmkzxopm04ossal8pwml55c4j33ry80q7v62tlwu8quftml8'
                        init={{
                            initialValue: defaultValue,
                            height: 500,
                            menubar: true,
                            plugins: [
                                'advlist autolink lists link image charmap print preview anchor',
                                'searchreplace visualblocks code fullscreen',
                                'insertdatetime media table paste code help wordcount'
                            ],
                            toolbar: 'undo redo | formatselect | ' +
                                'bold italic backcolor | alignleft aligncenter ' +
                                'alignright alignjustify | bullist numlist outdent indent | ' +
                                'removeformat | help',
                            content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                        }}
                        value={value}
                        onEditorChange={onChange}
                    />


                )}

            />
        </div>
    )
}

export default RTE