import React, { FC } from "react";
import Logo from "@/shared/Logo/Logo";
import Navigation from "@/shared/Navigation/Navigation";
import { NAVIGATION_COMPANY } from "@/data/navigation"; // Adjust import path as needed
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import Link from "next/link";

export interface CompanyHeaderProps {}

const CompanyHeader: FC<CompanyHeaderProps> = () => {
  return (
    <div className="nc-CompanyHeader relative w-full z-40 bg-white dark:bg-slate-900 shadow-sm">
      <div className="container">
        <div className="relative flex items-center justify-between py-4">
          <div className="flex items-center">
            <Logo />
            <div className="hidden lg:block ml-8">
              <Navigation navigations={NAVIGATION_COMPANY} />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/home-1">
              <ButtonPrimary sizeClass="px-6 py-2">
                Browse Marketplace
              </ButtonPrimary>
            </Link>
          </div>
        </div>
        
        {/* Mobile navigation */}
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 mt-2 pt-2">
          <Navigation navigations={NAVIGATION_COMPANY} />
        </div>
      </div>
    </div>
  );
};

export default CompanyHeader;