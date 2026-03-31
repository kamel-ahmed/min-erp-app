import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@heroui/table'
import { useFrappeGetDoc } from 'frappe-react-sdk'
import React from 'react'
import { useParams } from 'react-router'

type Props = {}

const CustomerDetails = (props: Props) => {

    const { customerId } = useParams()

    const { data, isLoading, error } = useFrappeGetDoc("Customer", customerId)
    console.log(data);

    if (isLoading) {
        return <p className="text-center">Loading...</p>
    }

    if (error) {
        return <p className="text-center text-red-500">Error: {error.message}</p>
    }

    if (!data) {
        return <p className="text-center">No customer found</p>
    }


    return (
        <>
            <h1 className='text-center text-2xl mb-5'><strong >CustomerDetails</strong></h1>
            <div className='flex justify-around'>

                <div className='  mb-5'>
                    <p className='p-3'><strong>Customer Name: </strong> {data.name}</p>
                    <p className='p-3'><strong>owner: </strong>{data.owner}</p>
                    <p className='p-3'><strong>doctype: </strong> {data.doctype}</p>
                </div>
                <div className='  mb-5'>
                    <p className='p-3 '><strong>creation: </strong> {data.creation}</p>
                    <p className='p-3'><strong>modified_by: </strong> {data.modified_by}</p>
                    <p className='p-3'><strong>customer_group: </strong>{data.customer_group}</p>
                </div>
                <div className=' mb-5'>
                    <p className='p-3'><strong>Customer type: </strong> {data.customer_type}</p>
                    <p className='p-3'><strong>disabled: </strong> {data.disabled ? "غير متاح" : "متاح"} </p>
                    <p className='p-3'><strong>modified_by: </strong>{data.modified_by}</p>
                </div>
            </div>

            <Table removeWrapper aria-label="Customers table">
                <TableHeader>
                    <TableColumn>Company</TableColumn>
                    <TableColumn>Credit Limit</TableColumn>
                    <TableColumn>Bypass Credit Limit Check at Sales Order</TableColumn>
                </TableHeader>
                <TableBody>
                    {data.credit_limits && data.credit_limits.length > 0 ?
                        (
                            data.credit_limits.map((item, index) => (
                                <TableRow key={item.index}>
                                    <TableCell>{item.company}</TableCell>
                                    <TableCell>{item.credit_limit}</TableCell>
                                    <TableCell>{item.bypass_credit_limit_check ? "نعم" : "لا"}</TableCell>
                                </TableRow>
                            ))
                        )
                        :

                        <TableRow >
                            <TableCell colSpan={3} className='text-center text-large font-bold bg-danger-100'>empty</TableCell>

                        </TableRow>
                    }

                </TableBody>
            </Table>
        </>
    )
}

export default CustomerDetails