import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Search as SearchIcon,
  RotateCcw,
  Users,
  Building,
  AlertCircle
} from 'lucide-react';

import { SEARCH_TYPES, SUB_SEARCH_TYPES, SEARCH_LABELS } from '@/lib/searchUtils';

export default function SearchForm({
  searchType,
  subSearchType,
  values,
  loading,
  error,
  onChange,
  onSearch,
  onNewSearch,
  setSearchType,
  setSubSearchType
}) {
  return (
    <form onSubmit={onSearch} className="bg-black bg-opacity-20 p-6 rounded-2xl space-y-5 backdrop-blur-sm border border-white/10">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <Select value={searchType} onValueChange={setSearchType}>
          <SelectTrigger className="w-full md:w-[150px] bg-white/10 border-white/20 text-white h-12">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={SEARCH_TYPES.CUSTOMER}>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{SEARCH_LABELS.customer}</span>
              </div>
            </SelectItem>
            <SelectItem value={SEARCH_TYPES.AGENT}>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                <span>{SEARCH_LABELS.agent}</span>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>

        {searchType === SEARCH_TYPES.CUSTOMER && (
          <div className="flex bg-white/10 p-1 rounded-lg gap-1">
            {SUB_SEARCH_TYPES.CUSTOMER.map((type) => (
              <Button
                key={type}
                type="button"
                variant={subSearchType === type ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSubSearchType(type)}
                className={subSearchType === type ? 'bg-white/90 text-black' : 'text-white hover:bg-white/20'}
              >
                {type === 'name_id' && 'שם / ת.ז.'}
                {type === 'phone' && 'טלפון'}
                {type === 'card' && 'כרטיס'}
              </Button>
            ))}
          </div>
        )}

        {searchType === SEARCH_TYPES.AGENT && (
          <div className="flex bg-white/10 p-1 rounded-lg">
            <Button
              type="button"
              variant="default"
              size="sm"
              className="bg-white/90 text-black"
            >
              שם / מזהה משווק
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {searchType === SEARCH_TYPES.CUSTOMER && subSearchType === 'name_id' && (
          <>
            <Input name="name" placeholder="שם לקוח" value={values.name || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
            <Input name="idNumber" placeholder="מס' ת.ז./דרכון" value={values.idNumber || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
          </>
        )}
        {searchType === SEARCH_TYPES.CUSTOMER && subSearchType === 'phone' && (
          <Input name="phone" placeholder="מספר טלפון" value={values.phone || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
        )}
        {searchType === SEARCH_TYPES.CUSTOMER && subSearchType === 'card' && (
          <>
            <Input name="cardNumber" placeholder="4 ספרות אחרונות של כרטיס" value={values.cardNumber || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
            <Input name="Token" placeholder="טוקן של כרטיס" value={values.Token || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
          </>
        )}
        {searchType === SEARCH_TYPES.AGENT && subSearchType === 'marketer_name_id' && (
          <>
            <Input name="marketerName" placeholder="שם משווק" value={values.marketerName || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
            <Input name="companyId" placeholder="מזהה משווק" value={values.companyId || ""} onChange={onChange} className="h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-300" />
          </>
        )}
      </div>

      <div className="flex justify-end items-center pt-2 gap-3">
        <Button type="button" variant="ghost" onClick={onNewSearch} className="gap-2 text-white hover:bg-white/10 hover:text-white">
          <RotateCcw className="w-4 h-4" /> חיפוש חדש
        </Button>
        <Button type="submit" disabled={loading} className="gap-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-bold h-12 px-8 text-base">
          {loading ? <SearchIcon className="w-5 h-5 animate-spin" /> : <SearchIcon className="w-5 h-5" />}
          חפש
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="mt-4 bg-red-500/20 border-red-500/50 text-white">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}

