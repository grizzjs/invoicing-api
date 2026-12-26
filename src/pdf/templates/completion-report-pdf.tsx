import {
  Document,
  Page,
  Image as PDFImage,
  Text,
  View,
} from '@react-pdf/renderer';
import { createTw } from 'react-pdf-tailwind';

import type { CompletionReportDto } from 'src/completion-reports/dto/completion-report.dto';
import { company } from '../company';
import { formatDate } from '../lib/format-date';

const tw = createTw({
  theme: {
    fontFamily: {
      sans: ['NotoSans'],
      mono: ['NotoSansMono'],
    },
  },
});

type CompletionReportPDFProps = {
  entity: CompletionReportDto;
};

// ── Component ───────────────────────────────────────────────────────────────
const CompletionReportPDF = ({ entity }: CompletionReportPDFProps) => (
  <Document>
    <Page
      size="A4"
      style={{
        ...tw('px-10 py-10 text-[9px] text-gray-800 bg-white'),
        fontFamily: 'NotoSans',
      }}
    >
      {/* Header */}
      <View style={tw('flex-row items-start mb-2')}>
        {/* Logo + Address */}
        <View style={{ flex: 1 }}>
          <PDFImage
            src={company.logo}
            style={{
              width: 160,
              height: 50,
              objectFit: 'contain',
              objectPositionX: 0,
              objectPositionY: 0,
              alignSelf: 'flex-start',
            }}
          />
          <Text style={tw('text-[10px] mt-1')}>{company.address}</Text>
          <Text style={tw('text-[10px]')}>{company.contact}</Text>
        </View>

        {/* Title */}
        <View
          style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center' }}
        >
          <Text style={tw('text-2xl font-bold')}>Completion Report</Text>
        </View>
      </View>

      <View style={tw('border-t border-gray-300 mt-2 mb-6')} />

      {/* Bill To + General Info */}

      <View style={tw('flex-row mb-6')}>
        {/* Bill To — 2/3 width */}
        <View style={{ flex: 2 }}>
          <Text style={tw('font-bold')}>Bill to</Text>
          <Text style={tw('text-gray-700')}>
            {entity.jobOrder.customer.name}
          </Text>
          <Text style={tw('text-gray-700')}>
            {entity.jobOrder.customer.address}
          </Text>
          <Text style={tw('text-gray-700')}>
            {entity.jobOrder.customer.tin}
          </Text>
          <Text style={tw('text-gray-700')}>
            {entity.jobOrder.customer.phoneNumber}
          </Text>
        </View>

        {/* General Info — 1/3 width */}
        <View style={{ flex: 1 }}>
          <Text style={tw('font-bold')}>General Information</Text>
          <View style={tw('flex-row')}>
            <Text style={tw('flex-1')}>Date</Text>
            <Text style={tw('text-right')}>
              {formatDate(entity.createDate)}
            </Text>
          </View>
          <View style={tw('flex-row')}>
            <Text style={tw('flex-1')}>Completion No.</Text>
            <Text style={tw('text-right')}>{entity.id}</Text>
          </View>
          <View style={tw('flex-row')}>
            <Text style={tw('flex-1')}>Job Order No.</Text>
            <Text style={tw('text-right')}>{entity.jobOrder.id}</Text>
          </View>
        </View>
      </View>
      {/* Table Header */}
      <View style={tw('flex-row border-b border-gray-200 pb-2 mb-1')}>
        <Text style={tw('flex-1 font-bold')}>Item Description</Text>
        <Text style={tw('w-[72px] font-bold text-center')}>
          Quantity Ordered
        </Text>
        <Text style={tw('w-[80px] font-bold text-right')}>
          Quantity Completed
        </Text>
      </View>

      {/* Table Rows */}
      {entity.lineItems.map((item, i) => (
        <View key={i} style={tw('flex-row border-b border-gray-200 py-2')}>
          <View style={tw('flex-1')}>
            <Text
              style={{ ...tw('text-gray-800'), fontFamily: 'NotoSansMono' }}
            >
              {item.jobOrderLineItem.name}
            </Text>
            <Text
              style={{
                ...tw('text-gray-500 text-[8px]'),
                fontFamily: 'NotoSansMono',
              }}
            >
              {item.jobOrderLineItem.description}
            </Text>
          </View>
          <Text
            style={{
              ...tw('w-[72px] text-center text-gray-700'),
              fontFamily: 'NotoSansMono',
            }}
          >
            {item.jobOrderLineItem.quantity}
          </Text>
          <Text
            style={{
              ...tw('w-[80px] text-right text-gray-700'),
              fontFamily: 'NotoSansMono',
            }}
          >
            {item.quantity}
          </Text>
        </View>
      ))}

      {/* Notes */}
      <View style={tw('flex-row mt-6')}>
        {/* Note */}
        <View style={{ flex: 1 }}>
          <Text style={tw('font-bold mb-1')}>Note:</Text>
          <Text style={tw('text-[8px] text-gray-700')}>
            This is a temporary completion report. Our official invoice will be
            issued upon return of this report and signed by the customer.
          </Text>
        </View>

        {/* Signature */}
        <View style={{ flex: 1, paddingLeft: 24 }}>
          <Text style={tw('font-bold mb-4 text-xs')}>
            Received the above services in good order and condition.
          </Text>
          <View style={tw('border-t border-gray-800 mt-8 pt-1')}>
            <Text
              style={{
                ...tw('text-center text-[8px] text-gray-600'),
                fontStyle: 'italic',
              }}
            >
              Customer's Signature
            </Text>
          </View>
        </View>
      </View>
    </Page>
  </Document>
);

export default CompletionReportPDF;
