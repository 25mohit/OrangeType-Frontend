import ApiWaitLoader from "@/app/components/Loaders/ApiWaitLoader";
import NoDataFound from "@/app/components/NoDataFound";
import { RightArrow } from "@/app/icons"
import { getTestResults } from "@/slices/testThunk";
import { AppDispatch, RootState } from "@/store/store";
import moment from "moment";
import Link from "next/link"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const HistoryTable = ({ isSplit }: { isSplit: boolean }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { testResults, resultsLoading } = useSelector((state: RootState) => state.testThunk);

    useEffect(() => {
        dispatch(getTestResults({ page: 1, limit: 12 }))
    }, [dispatch])

    console.log('testResults', testResults);
    
    return (
        <div className="flex flex-col items-center gap-4">
            {
                resultsLoading ? <ApiWaitLoader />
                    : testResults?.length > 0 ?
                    <>
                        <table className="w-full border border-collapse table-fixed">
                            <thead>
                                <tr className="border-b ">
                                    <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[20%]">Duration</th>
                                    <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[25%]">Date</th>
                                    <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[15%]">WPM</th>
                                    <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[20%]">Accuracy</th>
                                    {
                                        isSplit &&
                                        <>
                                            <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[25%]">Key Pressed</th>
                                            <th className="border  border-[#3A3F3C] px-4 py-2 text-[12px] text-left w-[20%]">Result</th>
                                        </>
                                    }

                                </tr>
                            </thead>
                            <tbody>
                                {
                                    testResults?.map((data: any, index: number) =>
                                        <tr key={index}>
                                            <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.duration}s</td>
                                            <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{moment(data.createdAt).format('DD/MM/YYYY')}</td>
                                            <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.netWpm}</td>
                                            <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.accuracy} %</td>
                                            {
                                                isSplit &&
                                                <>
                                                    <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">{data.totalKeyPressed}</td>
                                                    <td className="border  border-[#3A3F3C] text-[#EAE8E4] px-4 py-2 text-[12px]">View</td>
                                                </>
                                            }
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                        <Link href="/user/statistics/view-all" className="text-sm flex items-center gap-3">View all history <RightArrow /></Link>
                    </> : 
                    <NoDataFound />
            }
        </div>
    )
}

export default HistoryTable