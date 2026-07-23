"use client";
import React, { useEffect, useContext, useState } from "react";
import { CrowdFundingContext } from "../../../Context/CrowdFunding";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { currentAccount, getCampaigns } = useContext(CrowdFundingContext);

  const [campaignData, setCampaignData] = useState([]);
  const [stats, setStats] = useState({
    totalCampaigns: 0,
    totalVolume: 0,
    totalDonations: 0,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchStats = async () => {
      try {
        const allData = await getCampaigns();
        
        let totalVol = 0;
        let validCampaigns = [];

        allData.forEach((item) => {
          totalVol += parseFloat(item.amountCollected);
          // Only show up to 10 latest campaigns in graph to keep it clean
          validCampaigns.push({
            name: item.title.length > 15 ? item.title.slice(0, 15) + "..." : item.title,
            target: parseFloat(item.target),
            collected: parseFloat(item.amountCollected),
          });
        });

        setStats({
          totalCampaigns: allData.length,
          totalVolume: totalVol.toFixed(4),
        });

        // Get the top 10 most recent campaigns for the chart
        setCampaignData(validCampaigns.slice(-10));
      } catch (error) {
        console.log(error);
      }
    };

    if (currentAccount) {
      fetchStats();
    }
  }, [currentAccount, getCampaigns]);

  if (!mounted) return null;

  if (!currentAccount) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 flex-col">
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-lg text-center border border-gray-100">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4 tracking-tight">Access Denied</h1>
          <p className="text-gray-600 mb-8 font-medium">Please connect your Web3 Wallet to access the dashboard analytics and track your campaigns.</p>
          <Link 
            href="/"
            className="inline-flex items-center justify-center h-12 px-8 font-semibold tracking-wide text-white transition duration-200 rounded-lg shadow-md background hover:opacity-90 focus:shadow-outline focus:outline-none"
          >
            ← Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-6 border-b border-gray-200">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Campaign Analytics</h1>
            <p className="mt-2 text-lg text-gray-500 font-medium">Overview of your crowdfunding ecosystem performance.</p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center space-x-4">
             <Link 
              href="/"
              className="inline-flex items-center justify-center h-12 px-6 font-semibold tracking-wide text-gray-700 bg-white border-2 border-gray-200 transition duration-200 rounded-xl hover:border-gray-300 hover:bg-gray-50"
            >
               ← Back to Home
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white overflow-hidden rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center transition-all hover:shadow-md">
            <dt className="truncate text-sm font-bold text-gray-500 uppercase tracking-widest">Total Campaigns</dt>
            <dd className="mt-2 text-5xl font-black text-gray-900 tracking-tighter">{stats.totalCampaigns}</dd>
          </div>
          <div className="bg-white overflow-hidden rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center transition-all hover:shadow-md">
            <dt className="truncate text-sm font-bold text-gray-500 uppercase tracking-widest">Total ETH Raised</dt>
            <dd className="mt-2 text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 tracking-tighter">{stats.totalVolume} <span className="text-2xl text-gray-400 font-bold">ETH</span></dd>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden rounded-2xl shadow-lg p-6 flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
            <dt className="truncate text-sm font-bold text-gray-400 uppercase tracking-widest relative z-10">Active Account</dt>
            <dd className="mt-2 text-lg font-mono text-green-400 relative z-10 break-all">
              {currentAccount}
            </dd>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mt-8">
           <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Funding Progress Summary</h2>
              <p className="text-sm text-gray-500 mt-1 font-medium">Comparison of target thresholds vs collected amounts across all campaigns.</p>
           </div>
           
           <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={campaignData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 10,
                }}
                barSize={32}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 13, fontWeight: 500 }}
                  dy={10}
                />
                <YAxis 
                   axisLine={false}
                   tickLine={false}
                   tick={{ fill: '#6B7280', fontSize: 13, fontWeight: 500 }}
                   dx={-10}
                   tickFormatter={(value) => `${value} ETH`}
                />
                <Tooltip 
                  cursor={{fill: '#F3F4F6'}}
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: '#E5E7EB' }}
                />
                <Legend 
                  iconType="circle"
                  wrapperStyle={{ paddingTop: '20px' }}
                />
                <Bar 
                  dataKey="target" 
                  name="Funding Target (ETH)" 
                  fill="#E5E7EB" 
                  radius={[6, 6, 0, 0]}
                />
                <Bar 
                  dataKey="collected" 
                  name="Collected (ETH)" 
                  fill="url(#colorCollected)" 
                  radius={[6, 6, 0, 0]} 
                />
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#644df6" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
