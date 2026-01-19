"use client";

import React, { FC, useState } from "react";
import Logo from "@/shared/Logo/Logo";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import Link from "next/link";

export interface MainNavCompanyProps {
  className?: string;
}

const MainNavCompany: FC<MainNavCompanyProps> = ({ className = "" }) => {
  const [showSearchForm, setShowSearchForm] = useState(false);
  const router = useRouter();

  const renderMagnifyingGlassIcon = () => {
    return (
      <svg
        width={22}
        height={22}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 22L20 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  const renderSearchForm = () => {
    return (
      <form
        className="flex-1 py-2 text-slate-900 dark:text-slate-100"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/search");
        }}
      >
        <div className="bg-slate-50 dark:bg-slate-800 flex items-center space-x-1.5 px-5 h-full rounded">
          {renderMagnifyingGlassIcon()}
          <input
            type="text"
            placeholder="Type and press enter"
            className="border-none bg-transparent focus:outline-none focus:ring-0 w-full text-base"
            autoFocus
          />
          <button type="button" onClick={() => setShowSearchForm(false)}>
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <input type="submit" hidden value="" />
      </form>
    );
  };

  return (
    <div className={`nc-MainNavCompany relative z-10 bg-white dark:bg-slate-900 ${className}`}>
      <div className="container">
        <div className="h-16 flex justify-between items-center">
          <div className="flex items-center">
            <Logo />
            <div className="hidden md:block ml-8">
              <div className="flex items-center space-x-6">
                <Link href="/" className="font-medium hover:text-primary-600">
                  Home
                </Link>
                <Link href="/import" className="font-medium hover:text-primary-600">
                  Import
                </Link>
                <Link href="/export" className="font-medium hover:text-primary-600">
                  Export
                </Link>
                <Link href="/home-1" className="font-medium hover:text-primary-600">
                  Marketplace
                </Link>
                <Link href="/about" className="font-medium hover:text-primary-600">
                  About
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {showSearchForm ? (
              <div className="flex-1 max-w-lg">{renderSearchForm()}</div>
            ) : (
              <>
                <button
                  className="rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none items-center justify-center p-2"
                  onClick={() => setShowSearchForm(!showSearchForm)}
                >
                  {renderMagnifyingGlassIcon()}
                </button>
                <Link href="/home-1">
                  <ButtonPrimary sizeClass="px-6 py-2">
                    Browse Products
                  </ButtonPrimary>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainNavCompany;