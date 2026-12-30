import { Headset, Luggage, UserPlus, Wallet } from 'lucide-react'
import React from 'react'

const featuresList = [
    {
        heading: "24 x 7 Customer Support",
        content: "We provide complete customer support for better experience and solving your issues.",
        icon: Headset
    },
    {
        heading: "Expense Management",
        content: "Easily track, manage, and monitor your expenses to stay within your budget.",
        icon: Wallet
    },
    {
        heading: "Collaborator Invitations",
        content: "Invite collaborators to your workspace and seamlessly manage plans together.",
        icon: UserPlus
    },
    {
        heading: "Smart Packing List",
        content: "Generate smart packing lists to ensure you never forget essential items for your trip.",
        icon: Luggage
    }
]

const Features = () => {
    return (
        <section className='py-20 px-20 bg-amber-100'>
            <div>
                <h2 className='text-5xl font-bold text-center mb-24'>Features</h2>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-4'>

                {
                    featuresList.map((data, index) => {
                        return (
                            <div key={index} className='border border-gray-300 rounded-lg p-4 text-center bg-white'>
                                <div>
                                    <data.icon className='mx-auto h-15 w-15 mt-4 text-purple-700' />
                                </div>

                                <h3 className='text-2xl font-semibold mt-4'> {data.heading} </h3>

                                <p className='my-2 text-gray-700'>
                                    {data.content}
                                </p>
                            </div>
                        )
                    })
                }

            </div>
        </section>
    )
}

export default Features
