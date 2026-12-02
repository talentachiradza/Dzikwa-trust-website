import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Users, Download, Mail, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { getSubscribers, getContacts } from '@/service/serviceApi.js';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SubscribersPage = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [subscribersData, contactsData] = await Promise.all([
          getSubscribers(),
          getContacts(),
        ]);
        setSubscribers(subscribersData);
        setContacts(contactsData);
      } catch (error) {
        toast({
          title: "Error fetching data",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  const exportToCsv = (data, filename) => {
    if (data.length === 0) {
      toast({
        title: "No data to export",
      });
      return;
    }
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => 
          `"${String(row[header] || '').replace(/"/g, '""')}"`
        ).join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "✅ Export Successful",
      description: `${filename} has been downloaded.`,
    });
  };

  const DataTable = ({ data, columns, emptyMessage, emptyDescription }) => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary-custom" />
        </div>
      );
    }
  
    if (data.length === 0) {
      return (
        <div className="px-6 py-12 text-center text-gray-500">
          <p className="text-lg font-semibold">{emptyMessage}</p>
          <p>{emptyDescription}</p>
        </div>
      );
    }
  
    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map(col => (
                <th key={col.accessor} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {col.Header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <motion.tr key={row.id || index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
                {columns.map(col => (
                  <td key={col.accessor} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {col.Cell ? col.Cell({ value: row[col.accessor] }) : String(row[col.accessor] || '')}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
  const subscriberColumns = [
    { Header: 'Email Address', accessor: 'email', Cell: ({ value }) => <span className="font-medium text-gray-900">{value}</span> },
    { Header: 'Date Subscribed', accessor: 'subscribed_at', Cell: ({ value }) => new Date(value).toLocaleString() },
  ];

  const contactColumns = [
    { Header: 'Name', accessor: 'name', Cell: ({ value }) => <span className="font-medium text-gray-900">{value}</span> },
    { Header: 'Email', accessor: 'email' },
    { Header: 'Subject', accessor: 'subject' },
    { Header: 'Date Submitted', accessor: 'created_at', Cell: ({ value }) => new Date(value).toLocaleString() },
  ];

  return (
    <>
      <Helmet>
        <title>Submissions - Dzikwa Trust Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="bg-light-custom min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mb-8">
              <Link to="/admin" className="text-primary-custom font-semibold hover:underline flex items-center mb-2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin Dashboard
              </Link>
              <h1 className="text-4xl font-bold text-dark-custom">
                Submissions
              </h1>
            </div>

            <Tabs defaultValue="contacts">
              <TabsList className="grid w-full grid-cols-2 md:w-1/2 mb-4">
                <TabsTrigger value="contacts"><Mail className="w-4 h-4 mr-2"/>Contact Messages</TabsTrigger>
                <TabsTrigger value="subscribers"><Users className="w-4 h-4 mr-2"/>Newsletter Subscribers</TabsTrigger>
              </TabsList>
              
              <TabsContent value="contacts">
                <motion.div className="bg-white rounded-[10px] shadow-xl overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                  <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Contact Form Submissions</h2>
                    <Button onClick={() => exportToCsv(contacts, 'dzikwa_contacts.csv')} variant="outline" size="sm" disabled={contacts.length === 0}>
                      <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                  </div>
                  <DataTable
                    data={contacts}
                    columns={contactColumns}
                    emptyMessage="No contact messages yet."
                    emptyDescription="Submissions from the contact form will appear here."
                  />
                </motion.div>
              </TabsContent>
              
              <TabsContent value="subscribers">
                <motion.div className="bg-white rounded-[10px] shadow-xl overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                   <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Newsletter Subscribers</h2>
                    <Button onClick={() => exportToCsv(subscribers, 'dzikwa_subscribers.csv')} variant="outline" size="sm" disabled={subscribers.length === 0}>
                      <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                  </div>
                  <DataTable
                    data={subscribers}
                    columns={subscriberColumns}
                    emptyMessage="No subscribers yet."
                    emptyDescription="Sign-ups from the newsletter form will appear here."
                  />
                </motion.div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SubscribersPage;