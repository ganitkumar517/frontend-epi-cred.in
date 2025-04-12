'use client'
import React, { useState, useEffect } from 'react';
import ValidationAdmin from '../layout/ValidateAdmin';
import Leads from '../layout/Leads';
import SideBarNav from '../layout/SideBarNav';

export default function Page() {


    return (
        <div>
            <ValidationAdmin>
                <SideBarNav>
                    <Leads />
                </SideBarNav>
            </ValidationAdmin>
        </div>
    );
}
