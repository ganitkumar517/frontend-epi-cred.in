import React from 'react'
import ValidationAdmin from '../layout/ValidateAdmin'
import SideBarNav from '../layout/SideBarNav'

export default function page() {
    return (
        <div>
            <ValidationAdmin>
                <SideBarNav>
                    <div>this is agent</div>
                </SideBarNav>
            </ValidationAdmin>
        </div>
    )
}
