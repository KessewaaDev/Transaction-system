import { useState } from 'react'
import Title from './Title'
import TransactionTable from './Transactions'

import './App.css'
import Sidebar from './Sidebar'
import WalletForms from './Cards'
import Users from './Users'
import Transaction from './Hidden'


function App() {
  

  return (
    <>
    <div className='app-container'>
      <Title />
    </div>
    <div className='main-content'>
    <Sidebar />
    </div>
    <div className='content-area'>
    <WalletForms />
    <TransactionTable />
    <Users />
    <Transaction />
    </div>
    </>
  )
}

export default App
