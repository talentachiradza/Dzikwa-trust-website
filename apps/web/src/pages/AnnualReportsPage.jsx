import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, FileText, Calendar, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { getDownloads } from '@/service/serviceApi.js';

const AnnualReportsPage = () => {
    const [reports, setReports] = useState([]);
    const [filteredReports, setFilteredReports] = useState([]);
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = useState('All');
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await getDownloads();
                setReports(data || []);
                setFilteredReports(data || []);
                const uniqueYears = ['All', ...new Set(data.map(report => report.year).filter(Boolean))];
                setYears(uniqueYears.sort((a, b) => b - a));
            } catch (error) {
                console.error("Error fetching reports:", error);
                toast({
                    title: "Error fetching reports",
                    description: "Could not load the reports. Please try again later.",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, [toast]);
    
    useEffect(() => {
        if (selectedYear === 'All') {
            setFilteredReports(reports);
        } else {
            setFilteredReports(reports.filter(report => report.year === selectedYear));
        }
    }, [selectedYear, reports]);

    const handleDownload = (fileUrl, title) => {
        if (!fileUrl) {
             toast({
                title: "🚧 Download Not Available",
                description: `The file for "${title}" is not available yet.`,
                variant: "destructive",
            });
            return;
        }
        window.open(fileUrl, '_blank');
    };

	return (
		<>
			<Helmet>
				<title>Downloads - Dzikwa Trust</title>
				<meta name="description" content="Access and download annual reports, financial statements, and other official documents from Dzikwa Trust." />
			</Helmet>

			<section className="relative py-32 bg-cover bg-center" style={{ backgroundImage: "url('https://i.imgur.com/G4Y5A2f.jpg')" }}>
				<div className="absolute inset-0 bg-black/50"></div>
				<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
					<motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-bold mb-4">
                        Downloads
                    </motion.h1>
					<motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl max-w-3xl mx-auto">
						Transparency and accountability are core to our mission. Explore our reports to see the impact of your support.
					</motion.p>
				</div>
			</section>

			<section className="py-20 bg-light-custom">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-center mb-12">
						<h2 className="text-3xl font-bold text-dark-color mb-2 text-center">Document Archive</h2>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							Browse our collection of annual reports, financial statements, and impact summaries.
						</p>
					</motion.div>

                    {years.length > 1 && (
                        <div className="flex justify-center mb-10">
                            <div className="bg-white p-2 rounded-full shadow-md">
                                {years.map(year => (
                                    <Button key={year} variant={selectedYear === year ? 'default' : 'ghost'} onClick={() => setSelectedYear(year)} className="rounded-full">
                                        {year}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-12 w-12 animate-spin text-primary-custom" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredReports.length > 0 ? (
                                filteredReports.map((report, index) => (
                                    <motion.div key={report.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
                                        <div className="relative">
                                            <img src={report.cover_image_url || 'https://i.imgur.com/gYfCUIH.jpg'} alt={`Cover for ${report.title}`} className="h-56 w-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                            <div className="absolute bottom-0 left-0 p-4">
                                                <h3 className="text-white text-xl font-bold">{report.title}</h3>
                                            </div>
                                        </div>
                                        <div className="p-6 flex-grow flex flex-col">
                                            {report.year && (
                                                <div className="flex items-center text-sm text-gray-500 mb-4">
                                                    <Calendar className="w-4 h-4 mr-2" />
                                                    <span>Published: {report.year}</span>
                                                </div>
                                            )}
                                            <p className="text-gray-700 flex-grow">{report.description}</p>
                                            <Button onClick={() => handleDownload(report.file_url, report.title)} className="w-full mt-6" size="lg">
                                                <Download className="mr-2 h-5 w-5" />
                                                Download PDF
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <p className="text-center col-span-full text-gray-600">No reports found for the selected year.</p>
                            )}
                        </div>
                    )}
				</div>
			</section>
		</>
	);
};

export default AnnualReportsPage;