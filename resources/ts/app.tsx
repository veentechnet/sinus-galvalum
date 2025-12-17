import React, { memo } from 'react';

import { Routes, Route } from 'react-router-dom';
import Product from './products/components/product';
import ProductFlow from "./products/components/flow";
import Project from './projects/components/project';
import User from './users/components/user';
import Cashier from './cashiers/components/cashier';
import Store from './stores/components/store';
import Customer from './customers/components/customer';
import Credit from './credits/components/credit';
import Transaction from "./transactions/components/reports";
import Spend from './spends/components/spend';
import Dashboard from './dashboard/components/dashboard';
import Profile from './users/components/profile';
import CashierStore from './transactions/components/cashier';

const App = () => {
    return (
        <Routes>
            <Route path="/admin/product" element={<Product />} />
            <Route path="/admin/project" element={<Project />} />
            <Route path="/admin/user" element={<User />} />
            <Route path="/admin/cashier" element={<Cashier />} />
            <Route path="/admin/store" element={<Store />} />
            <Route path="/admin/customer" element={<Customer />} />
            <Route path="/admin/credit" element={<Credit />} />
            <Route path="/admin/product_flow" element={<ProductFlow />} />
            <Route path="/admin/transaction" element={<Transaction />} />
            <Route path="/admin/spend" element={<Spend />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/profile" element={<Profile />} />

            <Route path="/staff/cashier" element={<CashierStore />} />
        </Routes>
    );
}

export default memo(App);