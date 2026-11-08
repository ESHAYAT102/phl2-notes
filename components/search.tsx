'use client';

import { BorderBeam } from 'border-beam';
import { useTheme } from 'next-themes';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { fetchClient } from 'fumadocs-core/search/client/fetch';
import type { SharedProps } from 'fumadocs-ui/contexts/search';
import {
  SearchDialog, SearchDialogOverlay, SearchDialogContent,
  SearchDialogHeader, SearchDialogIcon, SearchDialogInput,
  SearchDialogClose, SearchDialogList, SearchDialogFooter,
} from 'fumadocs-ui/components/dialog/search';

export function NotesSearchDialog(props: SharedProps) {
  const search = useDocsSearch({ client: fetchClient() });
  const { resolvedTheme } = useTheme();
  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent className="search-dialog-content">
        <BorderBeam className="search-dialog-beam" duration={4} borderRadius={16}
          theme={resolvedTheme === 'dark' ? 'dark' : 'light'} active={props.open}>
          <div className="search-dialog-surface">
            <SearchDialogHeader>
              <SearchDialogIcon />
              <SearchDialogInput />
              <SearchDialogClose />
            </SearchDialogHeader>
            <SearchDialogList />
          </div>
        </BorderBeam>
      </SearchDialogContent>
      <SearchDialogFooter />
    </SearchDialog>
  );
}
