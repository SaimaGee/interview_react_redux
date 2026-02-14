import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Tabs,
  Tab,
} from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import './ItemTable.css';
import { CSSTransition } from 'react-transition-group';
import { openModal, closeModal, setTabValue, setImageLoading, setImageError } from '../store/modalSlice';
import type { RootState } from '../store';

interface Item {
  [key: string]: any;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index } = props;

  return (
    <div hidden={value !== index} className="tab-panel">
      {value === index && children}
    </div>
  );
}

// NodeRef-based fade transition using CSSTransition (avoids findDOMNode)
const FadeTransition = React.forwardRef(function FadeTransition(props: any, ref: React.Ref<any>) {
  const nodeRef = React.useRef<HTMLDivElement | null>(null);
  const { in: inProp, children, onEnter, onExited, ...other } = props;

  React.useImperativeHandle(ref, () => nodeRef.current as HTMLDivElement | null);

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={inProp}
      timeout={200}
      classNames="fade"
      unmountOnExit
      onEnter={onEnter}
      onExited={onExited}
      {...other}
    >
      <div ref={nodeRef}>
        {children}
      </div>
    </CSSTransition>
  );
});

const ItemTable: React.FC = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state: RootState) => state.modal);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8080/items');
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        setItems(Array.isArray(data) ? data : [data]);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleRowClick = (item: Item) => {
    dispatch(openModal(item));
  };

  const handleModalClose = () => {
    dispatch(closeModal());
  };

  const handleTabChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    dispatch(setTabValue(newValue));
  };

  // Reset image state when tab changes
  React.useEffect(() => {
    dispatch(setImageError(null));
    dispatch(setImageLoading(false));
  }, [dispatch]);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return (
      <div className="error-container">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="no-items-container">
        No items found
      </div>
    );
  }

  // Only display these columns
  const columnsToDisplay = ['guid', 'name', 'path'];

  // Map column names to display names
  const columnDisplayNames: { [key: string]: string } = {
    'guid': 'GUID',
    'name': 'Name',
    'path': 'Path'
  };

  return (
    <>
      <TableContainer component={Paper} className="item-table-container">
        <Table>
          <TableHead>
            <TableRow className="table-header-row">
              {columnsToDisplay.map((column) => (
                <TableCell key={column} className="table-header-cell">
                  {columnDisplayNames[column]}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow 
                key={item.guid} 
                onClick={() => handleRowClick(item)}
                className="clickable-row"
              >
                {columnsToDisplay.map((column, index) => (
                  <TableCell key={`${index}-${column}`}>
                    {column === 'path' 
                      ? String(item[column]).replace(/,/g, '/') 
                      : String(item[column])
                    }
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={modal.isOpen} onClose={handleModalClose} maxWidth="md" fullWidth TransitionComponent={FadeTransition}>
        <DialogTitle className="dialog-title">
          <span>{modal.selectedItem?.name || 'Item Details'}</span>
          <IconButton aria-label="close" onClick={handleModalClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Tabs value={modal.tabValue} onChange={handleTabChange}>
            <Tab label="Properties" />
            <Tab label="Image" />
          </Tabs>
          
          <TabPanel value={modal.tabValue} index={0}>
            <div className="properties-list">
              {items.length > 0 ? (
                // exclude guid, name, path from properties
                Object.entries(items[0])
                  .filter(([k]) => !['guid', 'name', 'path'].includes(k))
                  .flatMap(([key, value]) => {
                    if (value && typeof value === 'object' && !Array.isArray(value)) {
                      // If nested object, show its primitive entries as separate rows
                      return Object.entries(value).map(([subKey, subValue]) => (
                        <div className="property-row" key={`${key}.${subKey}`}>
                          <span className="property-key">{subKey}</span>
                          <span className="property-value">{subValue === null ? '' : String(subValue)}</span>
                        </div>
                      ));
                    }

                    // Primitive or array - show as single row
                    return (
                      <div className="property-row" key={key}>
                        <span className="property-key">{key}</span>
                        <span className="property-value">{value === null ? '' : String(value)}</span>
                      </div>
                    );
                  })
              ) : (
                <div>No properties available</div>
              )}
            </div>
          </TabPanel>
          
          <TabPanel value={modal.tabValue} index={1}>
            <div className="image-tab-container">
              {modal.selectedItem?.guid ? (
                <>
                  {modal.imageLoading && <div className="image-loading">Loading image...</div>}
                  {modal.imageError && <div className="image-error">Error loading image: {modal.imageError}</div>}
                  <img
                    className={`item-image ${modal.imageLoading ? 'hidden' : ''}`}
                    src={`http://localhost:8080/image/${modal.selectedItem.guid}`}
                    alt={modal.selectedItem?.name || 'Item image'}
                    onLoad={() => dispatch(setImageLoading(false))}
                    onError={(e) => {
                      dispatch(setImageLoading(false));
                      dispatch(setImageError('Failed to load image'));
                    }}
                    onLoadStart={() => dispatch(setImageLoading(true))}
                  />

                  {/* Path intentionally not displayed in Image tab */}
                </>
              ) : (
                <div>No image available</div>
              )}
            </div>
          </TabPanel>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ItemTable;
